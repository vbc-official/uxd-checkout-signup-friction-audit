<#
.SYNOPSIS
PowerShell runner for standalone skill repository uxd-checkout-signup-friction-audit.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/uxd-checkout-signup-friction-audit'
)

$ErrorActionPreference = 'Stop'
$SkillId = '282'
$SkillSlug = 'uxd-checkout-signup-friction-audit'
$RepoUrl = 'https://github.com/vbc-official/uxd-checkout-signup-friction-audit.git'

$RequiredInputs = @(
    @{ Field = 'Funnel Screens / URL'; Detail = 'Screenshots, Figma flows, or live staging screens from entry to confirmation.' },
    @{ Field = 'Funnel Analytics'; Detail = 'Step-by-step conversion rates, drop-off points, and top form validation errors if available.' },
    @{ Field = 'Business & Legal Constraints'; Detail = 'Mandatory compliance fields (KYC, VAT/tax ID, consent checkboxes, payment methods).' },
    @{ Field = 'Target Device Mix'; Detail = 'Mobile vs. desktop traffic split to prioritize keyboard and autofill ergonomics.' }
)
$Checklist = @(
    'Step-by-step friction audit table scoring field count, cognitive load, and technical blockers.',
    'Field-rationalization matrix (Keep / Defer / Delete) for every form input.',
    'Prioritized remediation backlog with projected conversion impact and A/B test metrics.',
    'Mobile form ergonomics check (inputmode, autocomplete, sticky primary CTA, error scroll).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Auditing Signup, Onboarding, and Checkout Flows to Cut Friction'
            Category = 'UI/UX & Design Systems'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
