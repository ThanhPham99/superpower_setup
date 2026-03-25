# superpower_setup

CLI tool để cài đặt [obra/superpowers](https://github.com/obra/superpowers) vào project Google Antigravity.

## Cài đặt & Sử dụng

### Cài đặt superpowers vào project

```bash
npx superpower_setup init
```

### Cập nhật superpowers lên phiên bản mới nhất

```bash
npx superpower_setup update
```

### Options

| Option | Mô tả | Mặc định |
|--------|--------|----------|
| `--target <path>` | Thư mục đích | Thư mục hiện tại |
| `--branch <name>` | Branch của repo superpowers | `main` |
| `--force` | Ghi đè files đã tồn tại | `false` |

### Ví dụ

```bash
# Cài đặt vào project hiện tại
npx superpower_setup init

# Cài đặt vào thư mục khác
npx superpower_setup init --target /path/to/project

# Ghi đè files đã có
npx superpower_setup init --force

# Cài đặt từ branch khác
npx superpower_setup init --branch develop
```

## Cấu trúc sau khi cài đặt

```
project-root/
├── .agents/
│   ├── skills/superpowers/       # 14 skills
│   ├── agents/superpowers/       # Agent definitions
│   ├── commands/superpowers/     # Custom commands
│   └── hooks/superpowers/        # Session hooks
├── GEMINI.md                     # Context file (tham chiếu skills)
└── gemini-extension.json         # Extension config
```

## Skills đi kèm

| Skill | Mô tả |
|-------|--------|
| **brainstorming** | Socratic design refinement |
| **test-driven-development** | RED-GREEN-REFACTOR cycle |
| **systematic-debugging** | 4-phase root cause process |
| **writing-plans** | Detailed implementation plans |
| **executing-plans** | Batch execution with checkpoints |
| **subagent-driven-development** | Fast iteration with two-stage review |
| **using-git-worktrees** | Parallel development branches |
| **requesting-code-review** | Pre-review checklist |
| **receiving-code-review** | Responding to feedback |
| **finishing-a-development-branch** | Merge/PR decision workflow |
| **verification-before-completion** | Ensure it's actually fixed |
| **dispatching-parallel-agents** | Concurrent subagent workflows |
| **writing-skills** | Create new skills |
| **using-superpowers** | Introduction to the skills system |

## License

MIT
