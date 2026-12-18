<#
.SYNOPSIS
PowerShell runner for standalone skill repository mkt-referral-viral-loop-design.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/mkt-referral-viral-loop-design'
)

$ErrorActionPreference = 'Stop'
$SkillId = '172'
$SkillSlug = 'mkt-referral-viral-loop-design'
$RepoUrl = 'https://github.com/vbc-official/mkt-referral-viral-loop-design.git'

$RequiredInputs = @(
    @{ Field = 'Sản phẩm, Giá trị đơn & Biên lợi nhuận'; Detail = 'Giá trị đơn hàng trung bình (AOV), biên lợi nhuận gộp và chi phí thu hút 1 khách hàng mới hiện tại (CAC).' },
    @{ Field = 'Tệp khách hàng hiện tại'; Detail = 'Số lượng khách hàng đang hoạt động, kênh liên lạc chính (Zalo, App, Email, Tại quầy).' },
    @{ Field = 'Cơ chế ghi nhận (Tracking)'; Detail = 'Mã giới thiệu (Referral Code), Link cá nhân hóa, hay đọc SĐT người giới thiệu khi đặt hàng.' },
    @{ Field = 'Hình thức phần thưởng dự kiến'; Detail = 'Voucher giảm giá, quà tặng vật lý, gia hạn gói dịch vụ hay điểm tích lũy đổi quà.' }
)
$Checklist = @(
    'Bản thiết kế Cơ cấu phần thưởng 2 chiều và Bài toán chi phí so với CAC.',
    'Luồng trải nghiệm người dùng (User Flow) từ lúc thấy lời mời đến lúc nhận thưởng.',
    'Bộ mẫu thông điệp (Banner thông báo, Tin nhắn soạn sẵn gửi bạn bè, Tin nhắn báo nhận quà).',
    'Bộ điều khoản thể lệ (Terms & Conditions) ngắn gọn, chống gian lận và đúng pháp luật.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Thiết kế cơ chế giới thiệu bạn bè (Referral) và vòng lặp lan truyền'
            Category = 'SEO, Nội dung, Social & Thương hiệu'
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
