window.OpsForgeData = {
  "modules": [
    {
      "slug": "linux",
      "title": "Linux Administration",
      "desc": "Build confidence with Ubuntu fundamentals, system administration and troubleshooting.",
      "tags": "Ubuntu, APT, SSH",
      "code": "ls -la\nsudo apt update\nsystemctl status nginx",
      "overview": "Linux administration on Ubuntu",
      "objectives": [
        "Explain the purpose and architecture of Linux Administration.",
        "Use the key tools and workflows associated with Ubuntu, APT, SSH.",
        "Apply the concepts in a safe, repeatable lab environment.",
        "Troubleshoot common issues using evidence rather than guesswork."
      ],
      "topics": [
        "Ubuntu",
        "APT",
        "SSH",
        "Core concepts and terminology",
        "Architecture and how the components interact",
        "Installation and initial configuration",
        "Common commands and configuration syntax",
        "Practical workflow and real-world use cases",
        "Security and operational best practices",
        "Troubleshooting and log inspection",
        "Revision checklist and interview preparation"
      ],
      "expanded_code": "sudo apt update && sudo apt install nginx\nsystemctl status nginx\njournalctl -u nginx -n 30 --no-pager\nip addr && ip route",
      "exercises": [
        "Inspect /etc, /var/log and /home; explain what each directory is for.",
        "Create a test user and group, then verify ownership and membership.",
        "Install and enable Nginx, inspect its logs and test the HTTP endpoint.",
        "Investigate a simulated disk-space issue using df -h and du -sh."
      ],
      "hints": [
        "Check the exact path before using rm or changing ownership.",
        "Use systemctl is-enabled separately from systemctl is-active.",
        "Use df -i as well as df -h when inode exhaustion is possible."
      ],
      "interview_questions": [
        "How do you find a process listening on a port?",
        "How would you troubleshoot a full filesystem?"
      ],
      "quick_revision": [
        "Define Linux Administration in your own words.",
        "Explain where it fits in a real DevOps workflow.",
        "Demonstrate at least two important commands or configuration patterns.",
        "Describe one failure scenario and a systematic way to investigate it."
      ],
      "mistakes": [
        "Avoid running destructive commands with sudo before checking the target path.",
        "Do not change ownership or permissions recursively without understanding the impact.",
        "Check service status and logs before restarting services."
      ],
      "course": [
        {
          "title": "Linux foundations and the command line",
          "explanation": "Linux is an operating system built around the Linux kernel. The kernel manages CPU time, memory, devices, filesystems and processes. A Linux distribution combines the kernel with system tools, package management and applications. Ubuntu is a Debian-based distribution commonly used on servers and cloud virtual machines.",
          "points": [
            "Shell: the program that reads commands; Bash is a common shell.",
            "Terminal: the interface used to interact with a shell.",
            "Root: the administrative account; use sudo for controlled privilege elevation.",
            "Filesystem: one directory tree beginning at /; devices and disks are represented through this tree.",
            "Ubuntu uses APT to manage software packages."
          ],
          "example": "whoami\nhostnamectl\nuname -r\ncat /etc/os-release\npwd",
          "practice": "Identify your Ubuntu version, kernel version, current user and hostname. Explain the difference between a terminal, shell and kernel."
        },
        {
          "title": "Filesystem navigation and essential commands",
          "explanation": "Linux paths are either absolute, starting with /, or relative to the current directory. Most system configuration lives in /etc, logs in /var/log, user home directories in /home, and optional locally installed software in /opt or /usr/local. Learn to inspect before changing or deleting anything.",
          "points": [
            "pwd shows the current directory; ls lists directory contents; cd changes location.",
            "Use ls -lah to include hidden files and readable sizes.",
            "mkdir -p creates nested directories; cp copies; mv moves or renames; rm removes.",
            "cat prints a whole file; less opens a scrollable view; head and tail inspect file beginnings and endings.",
            "Use man command or command --help to learn options."
          ],
          "example": "mkdir -p ~/opsforge/lab/{notes,backup}\nprintf 'first note\\n' > ~/opsforge/lab/notes/readme.txt\ncp ~/opsforge/lab/notes/readme.txt ~/opsforge/lab/backup/\nls -lah ~/opsforge/lab\nfind ~/opsforge/lab -type f",
          "practice": "Create a lab directory, add three files, copy one, rename one and locate all files with find. Verify each action with ls."
        },
        {
          "title": "Users, groups and permissions",
          "explanation": "Linux is multi-user. Every process runs with a user identity and group memberships. File permissions define read, write and execute access for the owner, group and others. Correct ownership and least privilege are essential for secure services.",
          "points": [
            "id and groups show identity and group membership; getent passwd lists account records.",
            "sudo adduser creates a user interactively; sudo usermod -aG group user adds supplementary group membership.",
            "chmod changes permissions; chown changes owner and group.",
            "Numeric permissions: read=4, write=2, execute=1. 750 means owner rwx, group r-x, others none.",
            "Avoid broad permissions such as 777; grant only the access a process needs."
          ],
          "example": "sudo adduser deployer\nsudo groupadd webops\nsudo usermod -aG webops deployer\nsudo chown -R deployer:webops /var/www\nsudo chmod -R 750 /var/www\nstat /var/www",
          "practice": "Create a test user and group in a disposable VM. Create a directory owned by that user and verify access using namei -l and stat."
        },
        {
          "title": "Processes, services and systemd",
          "explanation": "A process is a running program with a process ID (PID). A service is typically a long-running process managed by systemd. Service state, enablement at boot and process health are related but different: a service can be running now yet disabled at startup.",
          "points": [
            "ps aux and pgrep locate processes; top or htop show live resource usage.",
            "systemctl status checks a service; start, stop and restart change runtime state.",
            "enable configures a service to start at boot; disable removes that boot-time setting.",
            "journalctl reads systemd journal logs; use -u to filter by unit.",
            "Use graceful service commands before considering process termination."
          ],
          "example": "ps aux | head\nsystemctl status ssh\nsudo systemctl restart ssh\nsudo systemctl enable ssh\njournalctl -u ssh -n 50 --no-pager",
          "practice": "Inspect a service, identify its main PID, read its latest logs, and distinguish active state from enabled-at-boot state."
        },
        {
          "title": "Storage, packages, networking and troubleshooting",
          "explanation": "Server operations often begin with checking capacity, connectivity and logs. Ubuntu's APT handles package indexes and dependencies. Storage tools show filesystem capacity and directory usage; network tools inspect addresses, routes and listening sockets.",
          "points": [
            "sudo apt update refreshes package indexes; sudo apt upgrade installs available upgrades.",
            "apt install installs packages; apt remove removes packages while apt purge also removes package configuration.",
            "df -h reports filesystem capacity; du -sh reports directory usage; lsblk lists block devices.",
            "ip addr shows addresses; ip route shows routes; ss -tulpn lists listening sockets.",
            "Troubleshoot in layers: reproduce, inspect status, inspect logs, check dependencies, change one thing and verify."
          ],
          "example": "sudo apt update\nsudo apt install nginx\ndf -h\ndu -sh /var/log\nip addr\nip route\nss -tulpn\nsystemctl status nginx",
          "practice": "Install Nginx in a lab VM. Confirm its service state, listening port, local HTTP response and logs. Record a symptom, evidence, root cause and fix."
        }
      ],
      "course_intro": "This is a full, practical course in Linux Administration. Work through the lessons in order, run the examples in a safe lab, complete the practice task, and keep notes on what you observed."
    },
    {
      "slug": "shell-scripting",
      "title": "Shell Scripting",
      "desc": "Automate repeatable work with readable and reliable Bash scripts.",
      "tags": "Bash, cron, grep, awk",
      "code": "#!/usr/bin/env bash\nset -euo pipefail\nname=\"OpsForge\"\necho \"Hello, $name\"",
      "overview": "Reliable Bash automation",
      "objectives": [
        "Explain the purpose and architecture of Shell Scripting.",
        "Use the key tools and workflows associated with Bash, cron, grep, awk.",
        "Apply the concepts in a safe, repeatable lab environment.",
        "Troubleshoot common issues using evidence rather than guesswork."
      ],
      "topics": [
        "Bash",
        "cron",
        "grep",
        "awk",
        "Core concepts and terminology",
        "Architecture and how the components interact",
        "Installation and initial configuration",
        "Common commands and configuration syntax",
        "Practical workflow and real-world use cases",
        "Security and operational best practices",
        "Troubleshooting and log inspection",
        "Revision checklist and interview preparation"
      ],
      "expanded_code": "#!/usr/bin/env bash\nset -Eeuo pipefail\n\nSOURCE_DIR=\"${1:-/var/log}\"\nif [[ ! -d \"$SOURCE_DIR\" ]]; then\n  echo \"Directory not found: $SOURCE_DIR\" >&2\n  exit 1\nfi\nfind \"$SOURCE_DIR\" -maxdepth 1 -type f -name '*.log' -print",
      "exercises": [
        "Write a script that accepts and validates command-line arguments.",
        "Build a timestamped backup script with logging and exit-code checks.",
        "Create a disk-usage alert using df, awk and a configurable threshold.",
        "Schedule a tested script with cron and document its environment."
      ],
      "hints": [
        "Quote variables and use \"$@\" to preserve argument boundaries.",
        "Do not rely on set -e alone; handle expected failures explicitly.",
        "Test destructive scripts against temporary directories first."
      ],
      "interview_questions": [
        "What is the difference between $@ and $*?",
        "How do you handle errors and exit codes in Bash?"
      ],
      "quick_revision": [
        "Define Shell Scripting in your own words.",
        "Explain where it fits in a real DevOps workflow.",
        "Demonstrate at least two important commands or configuration patterns.",
        "Describe one failure scenario and a systematic way to investigate it."
      ],
      "mistakes": [
        "Quote variables to prevent word splitting and pathname expansion.",
        "Do not assume set -e handles every failure scenario.",
        "Test scripts in a temporary directory before using real data."
      ],
      "course": [
        {
          "title": "Bash script structure and execution",
          "explanation": "A shell script is a text file containing commands interpreted in sequence. The shebang selects the interpreter. Scripts automate repeatable administration tasks, but should validate inputs and report failures rather than blindly continuing.",
          "points": [
            "Start Bash scripts with #!/usr/bin/env bash.",
            "Make a script executable with chmod +x script.sh, then run ./script.sh.",
            "Use comments to explain intent, not restate obvious commands.",
            "Quote variables as \"$name\" to preserve spaces and avoid unintended word splitting.",
            "Use set -Eeuo pipefail thoughtfully; understand how each option changes error handling."
          ],
          "example": "#!/usr/bin/env bash\nset -Eeuo pipefail\n\nname=\"Sujal\"\nprintf 'Hello, %s\\n' \"$name\"",
          "practice": "Create hello.sh, add a shebang and variable, make it executable and run it from the terminal."
        },
        {
          "title": "Variables, input and arguments",
          "explanation": "Variables store values for later use. Bash variables are strings unless used in arithmetic contexts. Environment variables are inherited by child processes when exported. Positional parameters provide command-line arguments.",
          "points": [
            "Assign without spaces: app_name=\"nginx\"; read with \"$app_name\".",
            "export makes a variable available to child processes.",
            "$0 is the script name, $1 is the first argument, $# is the argument count and \"$@\" represents all arguments safely.",
            "Use read -r for user input and validate required arguments before acting.",
            "Use local inside functions to avoid unintended global variable changes."
          ],
          "example": "#!/usr/bin/env bash\nset -Eeuo pipefail\nif [[ $# -ne 1 ]]; then\n  echo \"Usage: $0 <username>\" >&2\n  exit 2\nfi\nuser_name=\"$1\"\nprintf 'Checking user: %s\\n' \"$user_name\"",
          "practice": "Write a script that accepts a username, rejects missing input and prints the supplied value safely."
        },
        {
          "title": "Conditions, comparisons and case statements",
          "explanation": "Conditional logic lets a script choose an action based on command results or values. Bash uses [[ ]] for many string and file tests. Numeric comparisons use operators such as -eq and -gt; strings commonly use = and !=.",
          "points": [
            "if, elif and else handle multiple branches.",
            "Use [[ -f file ]] for a regular file and [[ -d dir ]] for a directory.",
            "Use && and || to combine conditions; group complex expressions clearly.",
            "case is useful for menus and known command options.",
            "Prefer explicit validation and clear error messages over assuming input is correct."
          ],
          "example": "if [[ -f /etc/os-release ]]; then\n  echo \"OS information is available\"\nelse\n  echo \"OS information file is missing\"\nfi\n\ncase \"${1:-status}\" in\n  start|stop|status) echo \"Action: $1\" ;;\n  *) echo \"Usage: $0 {start|stop|status}\" >&2; exit 2 ;;\nesac",
          "practice": "Build a menu script with start, stop, status and invalid-option branches. Test every branch."
        },
        {
          "title": "Loops, arrays and functions",
          "explanation": "Loops repeat a task across a list or while a condition remains true. Arrays group values. Functions package reusable logic and can return an exit status to indicate success or failure.",
          "points": [
            "for item in ... iterates through values; while is useful for condition-driven repetition.",
            "Use \"${array[@]}\" to iterate safely through array elements.",
            "Associative arrays store key-value pairs and require declare -A.",
            "Functions can accept arguments through $1, $2 and so on.",
            "return communicates a status code; use printf or command output when a function must return data."
          ],
          "example": "servers=(web01 web02 db01)\nfor host in \"${servers[@]}\"; do\n  printf 'Checking %s\\n' \"$host\"\ndone\n\nis_root() { [[ $EUID -eq 0 ]]; }\nif is_root; then echo \"Root session\"; else echo \"Not root\"; fi",
          "practice": "Create an array of service names and use a function to check whether each name is non-empty. Print a summary."
        },
        {
          "title": "Files, text processing and automation",
          "explanation": "Shell scripts often process logs, configuration files and command output. Pipelines connect tools, while redirection controls where output and errors go. Cron can schedule recurring scripts, but scheduled environments may have a smaller PATH and no interactive terminal.",
          "points": [
            "> overwrites a file; >> appends; 2> redirects standard error; 2>&1 combines streams.",
            "grep searches text; cut extracts fields; sort and uniq organize values; awk processes columns; sed transforms streams.",
            "Use while IFS= read -r line to read lines safely.",
            "Use absolute paths in scheduled jobs and log output for diagnosis.",
            "Test scripts manually before scheduling; avoid overlapping runs for long tasks."
          ],
          "example": "#!/usr/bin/env bash\nset -Eeuo pipefail\nlog_file=\"$HOME/health-check.log\"\n{\n  date\n  uptime\n  df -h /\n} >> \"$log_file\" 2>&1\n\n# Example cron entry: run daily at 07:00\n# 0 7 * * * /home/user/health-check.sh",
          "practice": "Write a disk-usage report script that logs timestamp and root filesystem usage. Run it manually and inspect its output."
        }
      ],
      "course_intro": "This is a full, practical course in Shell Scripting. Work through the lessons in order, run the examples in a safe lab, complete the practice task, and keep notes on what you observed."
    },
    {
      "slug": "git-github",
      "title": "Git & GitHub",
      "desc": "Track changes, collaborate safely and understand modern Git workflows.",
      "tags": "Git, GitHub, Actions",
      "code": "git status\ngit add .\ngit commit -m \"Add learning notes\"\ngit push",
      "overview": "Version control workflow",
      "objectives": [
        "Explain the purpose and architecture of Git & GitHub.",
        "Use the key tools and workflows associated with Git, GitHub, Actions.",
        "Apply the concepts in a safe, repeatable lab environment.",
        "Troubleshoot common issues using evidence rather than guesswork."
      ],
      "topics": [
        "Git",
        "GitHub",
        "Actions",
        "Core concepts and terminology",
        "Architecture and how the components interact",
        "Installation and initial configuration",
        "Common commands and configuration syntax",
        "Practical workflow and real-world use cases",
        "Security and operational best practices",
        "Troubleshooting and log inspection",
        "Revision checklist and interview preparation",
        "GitLab and Bitbucket",
        "Branching strategies and code review",
        "Pull requests and merge requests",
        "Release tags and changelogs"
      ],
      "expanded_code": "git status\ngit switch -c feature/docs\ngit add README.md\ngit diff --staged\ngit commit -m \"Improve project documentation\"\ngit push -u origin feature/docs",
      "exercises": [
        "Create a repository with README and .gitignore.",
        "Practise branch, commit, push and pull request workflow.",
        "Create and resolve a merge conflict in a test branch.",
        "Compare reset, revert, restore, stash and rebase."
      ],
      "hints": [
        "Inspect git diff before staging and git diff --staged before committing.",
        "Never commit API keys, passwords or .env files.",
        "Prefer revert for undoing commits already shared with others."
      ],
      "interview_questions": [
        "Explain git fetch vs git pull.",
        "When would you use revert instead of reset?"
      ],
      "quick_revision": [
        "Define Git & GitHub in your own words.",
        "Explain where it fits in a real DevOps workflow.",
        "Demonstrate at least two important commands or configuration patterns.",
        "Describe one failure scenario and a systematic way to investigate it."
      ],
      "mistakes": [
        "Do not commit secrets or generated files unnecessarily.",
        "Avoid rewriting shared history with force pushes.",
        "Inspect staged changes before creating a commit."
      ],
      "course": [
        {
          "title": "Version control and Git fundamentals",
          "explanation": "Version control records changes over time so work can be reviewed, compared and recovered. Git is a distributed version control system: each clone contains repository history. Git tracks snapshots and metadata rather than simply storing a sequence of file diffs.",
          "points": [
            "Working tree contains files you edit; staging area selects changes for the next commit.",
            "Repository history is made of commits connected by parent relationships.",
            "git status shows current state; git diff shows unstaged changes; git diff --staged shows staged changes.",
            "A commit should represent a coherent change and have a useful message.",
            "Configure identity with git config --global user.name and user.email."
          ],
          "example": "git --version\ngit config --global user.name \"Your Name\"\ngit config --global user.email \"you@example.com\"\ngit init\ngit status",
          "practice": "Create a local repository, add a README, inspect the diff, stage it and create your first commit."
        },
        {
          "title": "Staging, commits and history",
          "explanation": "The staging area is a review boundary between edits and committed history. It lets you commit selected files or even selected hunks. A good commit message explains the change and its purpose.",
          "points": [
            "git add file stages a file; git add -p stages selected hunks interactively.",
            "git commit -m creates a commit from staged changes.",
            "git log --oneline --graph --decorate visualizes recent history.",
            "git show inspects a commit; git restore can discard working-tree changes when used carefully.",
            "Before committing, check git diff and git status."
          ],
          "example": "git status\ngit diff\ngit add README.md\ngit diff --staged\ngit commit -m \"docs: add project overview\"\ngit log --oneline --graph",
          "practice": "Make two separate changes and create two meaningful commits. Inspect each commit with git show."
        },
        {
          "title": "Branches, merging and conflict resolution",
          "explanation": "Branches are movable references to commits and allow work to happen independently. Merging integrates histories. Conflicts occur when Git cannot automatically combine overlapping changes; a person must decide the intended final content.",
          "points": [
            "git switch -c feature/name creates and switches to a branch.",
            "git merge branch integrates another branch into the current branch.",
            "A fast-forward merge moves the branch pointer; a three-way merge creates a merge commit when needed.",
            "Resolve conflict markers, test the result, stage resolved files and complete the merge.",
            "Keep branches focused and merge frequently to reduce divergence."
          ],
          "example": "git switch -c feature/readme\nprintf '\\nFeature notes\\n' >> README.md\ngit add README.md && git commit -m \"docs: add feature notes\"\ngit switch main\ngit merge feature/readme",
          "practice": "Create two branches that edit different lines, merge them, then intentionally edit the same line and practise resolving the conflict."
        },
        {
          "title": "Remote repositories and GitHub workflow",
          "explanation": "A remote is a named URL for another repository. GitHub hosts Git repositories and adds collaboration features such as pull requests, issues, code review and automated workflows. A pull request is a proposal to merge changes, not a Git command itself.",
          "points": [
            "git remote -v lists remotes; git remote add origin URL adds one.",
            "git push -u origin branch publishes a branch and sets its upstream.",
            "git fetch downloads remote references without merging them; git pull fetches and integrates.",
            "Use pull requests for review, discussion and automated checks.",
            "Never commit credentials, private keys, tokens or environment files."
          ],
          "example": "git remote add origin https://github.com/USER/REPO.git\ngit branch -M main\ngit push -u origin main\ngit fetch origin\ngit status",
          "practice": "Publish a practice repository, create a feature branch, push it and open a pull request on GitHub."
        },
        {
          "title": "Collaboration, recovery and repository hygiene",
          "explanation": "Team workflows depend on clear branching, small commits and safe recovery. Git provides tools to inspect and recover changes, but destructive commands should be understood before use. Repository hygiene makes projects easier to contribute to.",
          "points": [
            ".gitignore excludes generated files, local configuration and secrets from tracking.",
            "git revert creates a new commit that reverses an earlier commit; it is safer for shared history.",
            "git reset changes branch or staging state and can discard work depending on options.",
            "git stash temporarily stores uncommitted changes; inspect before applying or dropping.",
            "Use tags for release markers and protect important branches with review and checks."
          ],
          "example": "printf '.env\\nnode_modules/\\n*.log\\n' > .gitignore\ngit add .gitignore && git commit -m \"chore: add gitignore\"\ngit tag -a v1.0.0 -m \"First stable version\"\ngit tag",
          "practice": "Add a .gitignore, create a release tag and practise reverting a commit in a disposable repository."
        },
        {
          "title": "GitLab, Bitbucket and repository collaboration",
          "explanation": "GitHub, GitLab and Bitbucket all host Git repositories and provide collaboration features, but their product ecosystems and CI/CD integrations differ. The core Git commands remain portable; the hosting platform provides reviews, permissions, automation and project management.",
          "points": [
            "GitLab commonly combines repository hosting, merge requests, CI/CD pipelines and project planning.",
            "Bitbucket integrates with Atlassian products and supports pull requests and Bitbucket Pipelines.",
            "GitHub uses pull requests, Actions, branch protection and repository environments.",
            "Compare hosting, runner model, permission controls, integrations and pricing for a team's needs.",
            "Keep the Git repository as the source of truth for code and pipeline configuration."
          ],
          "example": "# Common collaboration workflow\\ngit switch -c feature/health-check\\ngit add .\\ngit commit -m \"feat: add health check\"\\ngit push -u origin feature/health-check\\n# Open a pull/merge request, request review and merge after checks pass.",
          "practice": "Create a feature branch and document how you would open and review a pull request in GitHub, a merge request in GitLab and a pull request in Bitbucket."
        },
        {
          "title": "Branching strategies, reviews and release hygiene",
          "explanation": "A branching strategy defines how teams isolate changes, integrate work and release software. The best strategy depends on team size, release cadence and deployment model; avoid adding branch complexity without a clear benefit.",
          "points": [
            "Feature branches isolate work and should be short-lived where practical.",
            "Trunk-based development emphasizes frequent integration into a protected main branch.",
            "Git Flow defines longer-lived branches such as develop and release; it may suit some scheduled release models.",
            "Pull/merge requests should include context, tests, screenshots or logs where relevant and rollback notes.",
            "Tags and release notes help connect deployed versions to source history."
          ],
          "example": "git log --oneline --decorate --graph --all\ngit tag -a v1.2.0 -m \"Release 1.2.0\"\ngit show v1.2.0",
          "practice": "Choose a branching model for a small team deploying several times per week. Explain how code review, hotfixes and releases would work."
        }
      ],
      "course_intro": "This is a full, practical course in Git & GitHub. Work through the lessons in order, run the examples in a safe lab, complete the practice task, and keep notes on what you observed."
    },
    {
      "slug": "networking",
      "title": "Networking",
      "desc": "Understand addressing, DNS, protocols, ports and connectivity troubleshooting.",
      "tags": "TCP/IP, DNS, SSH",
      "code": "ip addr\nip route\nping -c 4 8.8.8.8\nss -tulpn",
      "overview": "Network troubleshooting workflow",
      "objectives": [
        "Explain the purpose and architecture of Networking.",
        "Use the key tools and workflows associated with TCP/IP, DNS, SSH.",
        "Apply the concepts in a safe, repeatable lab environment.",
        "Troubleshoot common issues using evidence rather than guesswork."
      ],
      "topics": [
        "TCP/IP",
        "DNS",
        "SSH",
        "Core concepts and terminology",
        "Architecture and how the components interact",
        "Installation and initial configuration",
        "Common commands and configuration syntax",
        "Practical workflow and real-world use cases",
        "Security and operational best practices",
        "Troubleshooting and log inspection",
        "Revision checklist and interview preparation"
      ],
      "expanded_code": "ip addr\nip route\nss -tulpn\ndig example.com\ncurl -Iv https://example.com\nping -c 4 1.1.1.1",
      "exercises": [
        "Map your interface address, default gateway and DNS resolver.",
        "Inspect a listening service and identify its process.",
        "Trace a DNS or HTTP failure using dig and curl.",
        "Explain the path from a client through routing and firewall rules."
      ],
      "hints": [
        "Ping can be blocked even when an application works.",
        "Check DNS, route, firewall, listener and application in a logical order.",
        "Only open the ports and source ranges the service requires."
      ],
      "interview_questions": [
        "What happens after entering a URL in a browser?",
        "What is the difference between TCP and UDP?"
      ],
      "quick_revision": [
        "Define Networking in your own words.",
        "Explain where it fits in a real DevOps workflow.",
        "Demonstrate at least two important commands or configuration patterns.",
        "Describe one failure scenario and a systematic way to investigate it."
      ],
      "mistakes": [
        "Do not assume ping failure means a host is offline.",
        "Do not expose services on all interfaces unless required.",
        "Check DNS, routing, firewall and service state separately."
      ],
      "course": [
        {
          "title": "Networking foundations",
          "explanation": "A network lets systems exchange data using agreed protocols. The TCP/IP model separates responsibilities: IP handles addressing and routing, TCP provides reliable ordered transport, UDP provides lightweight datagrams, and application protocols define services such as HTTP and DNS.",
          "points": [
            "An IP address identifies a network interface; a subnet defines the address range.",
            "A default gateway forwards traffic to destinations outside the local subnet.",
            "TCP uses connections and acknowledgements; UDP does not provide built-in delivery guarantees.",
            "Ports identify application endpoints on a host, not physical connections.",
            "DNS maps names to records such as A, AAAA and CNAME."
          ],
          "example": "ip addr\nip route\nss -tulpn\nping -c 4 1.1.1.1\ngetent hosts example.com",
          "practice": "Find your interface address and default route. Compare connectivity to an IP address and name resolution for a hostname."
        },
        {
          "title": "IP addressing, subnetting and routing",
          "explanation": "IPv4 uses 32-bit addresses and CIDR notation to describe network prefixes. Subnetting divides address space into smaller networks. Routers forward packets based on routing tables and the most specific matching route.",
          "points": [
            "/24 represents 24 network bits and 8 host bits; /16 has a larger host range.",
            "Private IPv4 ranges include 10/8, 172.16/12 and 192.168/16.",
            "A route includes a destination prefix and next hop or interface.",
            "The default route is used when no more specific route matches.",
            "Use ip route get destination to inspect the route selected for a destination."
          ],
          "example": "ip -4 addr\nip route\nip route get 8.8.8.8\nip neigh",
          "practice": "Given a /24 network, identify the network address, broadcast address and usable host range. Inspect your own route table."
        },
        {
          "title": "TCP, UDP, ports and common protocols",
          "explanation": "Applications communicate through transport protocols and ports. Knowing common ports helps diagnose firewall rules and service reachability, but a port being open does not prove an application is healthy or secure.",
          "points": [
            "SSH commonly uses TCP 22; HTTP TCP 80; HTTPS TCP 443; DNS commonly uses UDP/TCP 53.",
            "TCP connection setup uses a handshake; UDP sends datagrams without a connection handshake.",
            "TLS protects application traffic in transit and authenticates server identity using certificates.",
            "A listening socket means a process has bound to an address and port.",
            "Firewalls filter traffic by source, destination, protocol and port."
          ],
          "example": "ss -tulpn\ncurl -I http://example.com\ncurl -Iv https://example.com\nnc -vz example.com 443",
          "practice": "Inspect local listening ports and test a remote TCP connection. Explain why a successful TCP check does not prove an HTTP application is healthy."
        },
        {
          "title": "DNS, HTTP and troubleshooting tools",
          "explanation": "DNS resolution and HTTP requests are frequent sources of application issues. Troubleshooting should separate name resolution, routing, transport connectivity, TLS and application response instead of treating all failures as one network problem.",
          "points": [
            "dig and nslookup query DNS; getent hosts uses system name-service configuration.",
            "curl displays HTTP response details; -I requests headers and -v adds diagnostic detail.",
            "traceroute or tracepath helps inspect the path, though intermediate devices may filter probes.",
            "tcpdump captures packets and should be used with appropriate permissions and privacy care.",
            "Check DNS, route, port, TLS and application logs in a consistent order."
          ],
          "example": "getent hosts example.com\ndig example.com\ncurl -v https://example.com\ntracepath example.com",
          "practice": "Diagnose a deliberately incorrect hostname and a service listening on the wrong port. Record the layer where each failure occurs."
        },
        {
          "title": "SSH and secure remote access",
          "explanation": "SSH provides encrypted remote login and secure file transfer. Key-based authentication is generally preferred over passwords for administration. Protect private keys and restrict access to only required users and systems.",
          "points": [
            "ssh user@host opens a remote shell; -i selects an identity file.",
            "ssh-keygen creates a key pair; the private key stays on the client.",
            "ssh-copy-id installs a public key on a remote account when permitted.",
            "scp copies files over SSH; sftp provides an interactive file-transfer session.",
            "Use known_hosts verification; do not blindly accept changed host keys."
          ],
          "example": "ssh-keygen -t ed25519 -C \"opsforge-lab\"\nssh user@server\nscp ./index.html user@server:/tmp/",
          "practice": "In a lab VM, configure key-based login, copy a file with scp and verify host-key checking."
        }
      ],
      "course_intro": "This is a full, practical course in Networking. Work through the lessons in order, run the examples in a safe lab, complete the practice task, and keep notes on what you observed."
    },
    {
      "slug": "aws",
      "title": "AWS Cloud Computing",
      "desc": "Learn cloud foundations and core AWS infrastructure services.",
      "tags": "IAM, EC2, S3, VPC",
      "code": "aws sts get-caller-identity\naws s3 ls",
      "overview": "AWS infrastructure fundamentals",
      "objectives": [
        "Explain the purpose and architecture of AWS Cloud Computing.",
        "Use the key tools and workflows associated with IAM, EC2, S3, VPC.",
        "Apply the concepts in a safe, repeatable lab environment.",
        "Troubleshoot common issues using evidence rather than guesswork."
      ],
      "topics": [
        "IAM",
        "EC2",
        "S3",
        "VPC",
        "Core concepts and terminology",
        "Architecture and how the components interact",
        "Installation and initial configuration",
        "Common commands and configuration syntax",
        "Practical workflow and real-world use cases",
        "Security and operational best practices",
        "Troubleshooting and log inspection",
        "Revision checklist and interview preparation",
        "Lambda and serverless triggers",
        "Elastic Beanstalk",
        "EBS, EFS and backup recovery",
        "RDS and DynamoDB",
        "SNS, SQS, EventBridge and CloudTrail",
        "EC2 ENIs, launch templates and Auto Scaling",
        "CloudFormation templates and stacks",
        "Amazon ECR and ECS task lifecycle",
        "Amazon EKS architecture and integration"
      ],
      "expanded_code": "aws sts get-caller-identity\naws ec2 describe-instances --output table\naws s3 ls\naws iam list-account-aliases",
      "exercises": [
        "Draw a VPC with public and private subnets across two Availability Zones.",
        "Launch an EC2 instance and deploy a static page using Nginx.",
        "Create an S3 bucket and compare private access with a CloudFront design.",
        "Inspect CloudWatch metrics and explain one useful alarm."
      ],
      "hints": [
        "Use IAM roles and least privilege instead of long-lived root credentials.",
        "A public subnet needs suitable routing and addressing, not just its name.",
        "Clean up lab resources and review billing after practice."
      ],
      "interview_questions": [
        "What is the difference between an IAM role and a user?",
        "Why deploy across multiple Availability Zones?"
      ],
      "quick_revision": [
        "Define AWS Cloud Computing in your own words.",
        "Explain where it fits in a real DevOps workflow.",
        "Demonstrate at least two important commands or configuration patterns.",
        "Describe one failure scenario and a systematic way to investigate it."
      ],
      "mistakes": [
        "Do not use root credentials for routine work.",
        "Do not make S3 buckets public without understanding the exposure.",
        "Remove unused lab resources to avoid unexpected charges."
      ],
      "course": [
        {
          "title": "Cloud computing and AWS global infrastructure",
          "explanation": "Cloud computing provides on-demand access to computing, storage, networking and managed services. AWS organizes infrastructure into Regions and Availability Zones. Choosing a Region affects latency, resilience, service availability and cost.",
          "points": [
            "A Region is a separate geographic area; an Availability Zone is an isolated location within a Region.",
            "Edge locations support services such as content delivery and DNS routing.",
            "Global services and regional services have different scopes; verify scope before designing IAM or resources.",
            "The shared responsibility model divides security responsibilities between AWS and the customer.",
            "Choose architecture based on availability, security, performance and cost requirements."
          ],
          "example": "# AWS CLI identity and default region\naws sts get-caller-identity\naws configure get region\naws ec2 describe-regions --output table",
          "practice": "Explain Region versus Availability Zone and identify the Region configured in your lab account."
        },
        {
          "title": "IAM, accounts and security foundations",
          "explanation": "Identity and Access Management controls who can access which AWS resources and what actions they can perform. Secure access starts with least privilege, strong authentication and avoiding long-lived credentials in scripts or source control.",
          "points": [
            "Users represent identities; groups organize users; roles provide assumable permissions.",
            "Policies are JSON documents describing Effect, Action, Resource and optional Condition.",
            "The root user should be protected with MFA and not used for routine tasks.",
            "Prefer roles and temporary credentials for workloads and federated access.",
            "Use IAM Access Analyzer and policy review to detect unintended access."
          ],
          "example": "aws sts get-caller-identity\naws iam list-account-aliases\n# Review permissions in the IAM console; do not paste credentials into scripts.",
          "practice": "Create a least-privilege policy for read-only access to one test resource. Explain each allowed action and resource."
        },
        {
          "title": "EC2 compute and Linux server deployment",
          "explanation": "Amazon EC2 provides virtual machines with configurable compute, memory, storage and networking. A deployment needs an instance, network path, security group rules, operating system configuration and a way to administer the server.",
          "points": [
            "Instance families are optimized for general purpose, compute, memory, storage or accelerated workloads.",
            "An AMI defines the base operating system and preconfigured software image.",
            "Security groups are stateful virtual firewalls attached to network interfaces.",
            "Use SSH only from trusted source ranges and expose web ports only when needed.",
            "Monitor instance status checks, system logs and application health separately."
          ],
          "example": "aws ec2 describe-instances --output table\naws ec2 describe-security-groups --output table\n# On an Ubuntu EC2 instance:\nsudo apt update && sudo apt install -y nginx\nsudo systemctl enable --now nginx",
          "practice": "Deploy a small Ubuntu EC2 lab instance, restrict SSH ingress to your own IP and serve a basic static page with Nginx."
        },
        {
          "title": "VPC, networking, storage and load balancing",
          "explanation": "A VPC is a logically isolated network in AWS. Subnets divide its address range and are associated with route tables. Internet gateways, NAT gateways and security controls determine connectivity. Storage and load balancing are selected according to workload needs.",
          "points": [
            "Public subnet routing commonly includes a route to an Internet Gateway; a public IP alone is not enough.",
            "Private subnets can use NAT for outbound IPv4 internet access without accepting unsolicited inbound connections.",
            "Security groups are stateful and attached to resources; network ACLs are stateless and operate at subnet boundaries.",
            "EBS provides block storage for EC2; S3 provides object storage; EFS provides shared file storage.",
            "An Application Load Balancer routes HTTP/HTTPS traffic using listener rules and target groups."
          ],
          "example": "aws ec2 describe-vpcs --output table\naws ec2 describe-subnets --output table\naws s3 ls\naws ec2 describe-route-tables --output table",
          "practice": "Draw a VPC with public and private subnets, route tables, an internet gateway and a NAT gateway. Label traffic direction."
        },
        {
          "title": "S3, monitoring, pricing and operational practice",
          "explanation": "S3 stores objects in buckets and is commonly used for static assets, backups and data lakes. CloudWatch collects metrics, logs and alarms. Cost control requires understanding pricing dimensions and removing unused resources.",
          "points": [
            "S3 bucket names are globally unique within the partition; objects are addressed by keys.",
            "Block public access by default; use IAM and bucket policies deliberately.",
            "Enable versioning when recovery from accidental overwrite or deletion is required.",
            "CloudWatch metrics and alarms help detect operational thresholds; CloudTrail records account API activity.",
            "EC2 costs can include compute, storage, data transfer and related services; stop or delete lab resources when finished."
          ],
          "example": "aws s3 mb s3://YOUR-UNIQUE-BUCKET\naws s3 cp ./index.html s3://YOUR-UNIQUE-BUCKET/\naws s3 ls s3://YOUR-UNIQUE-BUCKET/\naws s3 rm s3://YOUR-UNIQUE-BUCKET/index.html\naws s3 rb s3://YOUR-UNIQUE-BUCKET",
          "practice": "Create a private test bucket, upload and retrieve a file, then clean up. Review billing and set a budget alert."
        },
        {
          "title": "Serverless architecture: AWS Lambda and event triggers",
          "explanation": "Lambda runs code in response to events without requiring you to manage servers. Functions have a runtime, handler, execution role, memory, timeout and environment configuration. Event sources can include S3, EventBridge, API Gateway, SNS and stream services.",
          "points": [
            "A trigger invokes a function; an execution role grants the function permission to access other AWS services.",
            "Configure timeout, memory, environment variables, concurrency and logging deliberately.",
            "Use idempotent handlers because event delivery and retries can result in repeated processing.",
            "Send application logs to CloudWatch Logs and monitor invocations, errors and duration.",
            "Understand pricing dimensions such as requests and execution duration; avoid leaving high-frequency test triggers running."
          ],
          "example": "# Lambda design checklist\\n# Trigger: S3 ObjectCreated event\\n# Function: validate image metadata\\n# Role: least-privilege access to required bucket prefix\\n# Logs: CloudWatch Logs\\n# Failure path: retry / destination / dead-letter design",
          "practice": "Design an S3-triggered image-processing flow. Identify the event, function role, input/output locations, retry behaviour and monitoring signals."
        },
        {
          "title": "Elastic Beanstalk and managed application deployment",
          "explanation": "Elastic Beanstalk provides a managed application deployment experience while provisioning supporting AWS resources. You upload application code and configure an environment; the platform manages much of the underlying deployment workflow.",
          "points": [
            "An application is a logical container for versions and environments.",
            "An environment runs a specific application version on a selected platform.",
            "Environment configuration controls capacity, networking, environment variables and health settings.",
            "Use rolling or immutable deployment approaches based on availability and rollback needs.",
            "Review the resources Beanstalk creates and their costs; managed does not mean responsibility-free."
          ],
          "example": "# Typical Beanstalk workflow\\n# 1. Package application source\\n# 2. Create application and environment\\n# 3. Configure platform and environment variables\\n# 4. Deploy application version\\n# 5. Check health and logs\\n# 6. Roll back or terminate lab environment",
          "practice": "Draw the resources an Elastic Beanstalk web environment may create and explain what you would inspect when environment health becomes degraded."
        },
        {
          "title": "EBS, EFS, backups and storage lifecycle",
          "explanation": "EBS provides block storage commonly attached to EC2 instances, while EFS provides shared elastic file storage for multiple clients. Storage design should consider performance, durability, access patterns, backups and recovery objectives.",
          "points": [
            "EBS volumes are attached to EC2 and formatted/mounted by the operating system; snapshots back up volume data.",
            "Root volumes contain boot data; additional volumes can store application or database data.",
            "EFS provides shared file access over NFS and supports multiple compute clients.",
            "Mounting requires correct network reachability and security-group rules as well as OS mount configuration.",
            "Snapshots and backups should be tested through restore exercises; a backup that has never been restored is unproven."
          ],
          "example": "lsblk\\nsudo blkid\\nfindmnt\\ndf -h\\n# Inspect EBS volume and snapshot relationships in the AWS console/CLI.",
          "practice": "In a disposable EC2 environment, attach a small data volume, format and mount it, write a test file, then document a safe unmount and snapshot-based recovery plan."
        },
        {
          "title": "RDS, DynamoDB and managed databases",
          "explanation": "RDS manages relational database engines such as MySQL and PostgreSQL. DynamoDB is a managed NoSQL service with key-value and document data models. Choose based on query patterns, consistency, relationships, scaling and operational requirements.",
          "points": [
            "RDS supports automated backups, manual snapshots, Multi-AZ deployments and read replicas for different availability and scaling goals.",
            "Encryption at rest can use AWS KMS; use TLS for connections and restrict database network access.",
            "DynamoDB tables contain items identified by primary keys; partition and sort key design affects access patterns.",
            "DynamoDB supports on-demand and provisioned capacity modes, streams, global tables and point-in-time recovery.",
            "Do not expose databases publicly by default; connect from controlled application subnets and identities."
          ],
          "example": "# RDS connection investigation\\n# 1. Confirm endpoint DNS resolves\\n# 2. Check route and subnet reachability\\n# 3. Check database security group source rule\\n# 4. Check listener/port and TLS\\n# 5. Verify credentials and database health",
          "practice": "Compare a relational RDS workload with a DynamoDB workload. Define expected queries, availability needs, backup plan and security boundaries."
        },
        {
          "title": "Messaging, event-driven systems and CloudTrail",
          "explanation": "SNS, SQS and EventBridge decouple application components. SNS distributes messages to subscribers, SQS buffers work in queues, and EventBridge routes events based on rules. CloudTrail records AWS account activity for audit and investigation.",
          "points": [
            "Use SQS when consumers should process buffered messages independently and retry failed work.",
            "Use SNS for pub/sub fan-out to multiple subscribers.",
            "Use EventBridge to route events from AWS services and applications using event patterns.",
            "Design consumers to be idempotent and handle retries, duplicates and dead-letter queues.",
            "CloudTrail helps identify who or what called an AWS API, when it happened and from where."
          ],
          "example": "# Event-driven flow example\\nS3 upload → EventBridge rule → SQS queue → worker Lambda\\n# Audit question: inspect CloudTrail for the API call and principal.",
          "practice": "Design an order-processing workflow using EventBridge, SQS and Lambda. Explain how retries, duplicate messages and failed processing are handled."
        },
        {
          "title": "EC2 advanced networking, launch templates and Auto Scaling",
          "explanation": "EC2 instances use network interfaces, security groups, AMIs and launch configuration to define how they start and communicate. Auto Scaling Groups maintain desired capacity and replace unhealthy instances; load balancers distribute requests across healthy targets.",
          "points": [
            "An ENI is a virtual network interface with private IP addresses, security groups and other attributes.",
            "User data can run bootstrap commands at launch; keep scripts repeatable and avoid embedding secrets.",
            "Launch templates capture instance launch parameters and support versioning.",
            "An Auto Scaling Group defines minimum, maximum and desired capacity and can use health checks and scaling policies.",
            "ALB operates at the application layer for HTTP/HTTPS routing; NLB handles high-performance Layer 4 traffic."
          ],
          "example": "# EC2 investigation commands from the instance\nip addr\nip route\ncurl -s http://169.254.169.254/latest/meta-data/instance-id\n# Use IMDSv2 token flow for metadata access in production scripts.",
          "practice": "Design an Auto Scaling web tier behind an ALB across at least two Availability Zones. Explain launch template, health checks, target group and scaling signals."
        },
        {
          "title": "CloudFormation templates, stacks and rollback",
          "explanation": "CloudFormation is AWS-native Infrastructure as Code. A template describes resources and their relationships; a stack is the deployed collection of resources. Stack updates can be reviewed and rolled back when failures occur.",
          "points": [
            "Templates use sections such as Parameters, Resources, Outputs and optional Mappings, Conditions and Metadata.",
            "Resources declare AWS infrastructure and properties; intrinsic functions reference values and build dependencies.",
            "A stack groups resources created from a template and tracks updates.",
            "Change sets preview proposed stack updates before execution.",
            "Protect important resources with deletion policies and understand rollback behaviour."
          ],
          "example": "AWSTemplateFormatVersion: '2010-09-09'\nDescription: Simple S3 bucket example\nResources:\n  SiteBucket:\n    Type: AWS::S3::Bucket\n    Properties:\n      VersioningConfiguration:\n        Status: Enabled\nOutputs:\n  BucketName:\n    Value: !Ref SiteBucket",
          "practice": "Create a small CloudFormation template for a private versioned S3 bucket. Review a change set and explain what happens if an update fails."
        },
        {
          "title": "Amazon ECR and ECS container operations",
          "explanation": "ECR is a managed container image registry. ECS runs containerized workloads using task definitions, tasks, services and clusters. Fargate provides serverless compute for containers; the EC2 launch type uses customer-managed EC2 capacity.",
          "points": [
            "A task definition describes containers, image, CPU/memory, ports, environment and logging.",
            "A task is a running instantiation of a task definition; a service maintains desired task count.",
            "An ECS cluster is a logical grouping of capacity and services.",
            "Authenticate Docker to ECR, tag an image with the repository URI and push it.",
            "Use task execution roles for image pulls and log delivery, and task roles for application permissions."
          ],
          "example": "aws ecr get-login-password --region REGION | docker login --username AWS --password-stdin ACCOUNT.dkr.ecr.REGION.amazonaws.com\ndocker tag web:1.0 ACCOUNT.dkr.ecr.REGION.amazonaws.com/web:1.0\ndocker push ACCOUNT.dkr.ecr.REGION.amazonaws.com/web:1.0",
          "practice": "Containerize a small app, push a versioned image to a lab ECR repository and design an ECS Fargate service behind an ALB."
        },
        {
          "title": "Amazon EKS and Kubernetes on AWS",
          "explanation": "EKS provides a managed Kubernetes control plane integrated with AWS networking, identity and load-balancing services. Worker capacity can use managed node groups or Fargate profiles, depending on workload requirements.",
          "points": [
            "EKS control plane is managed by AWS; worker nodes run application Pods.",
            "Cluster networking uses VPC subnets and security controls; plan IP capacity before creating the cluster.",
            "IAM integrates with cluster access and workload identity mechanisms.",
            "Deploy Kubernetes Deployments, Services, ConfigMaps and Secrets using kubectl or GitOps workflows.",
            "Ingress controllers or Gateway implementations can integrate with AWS load balancers."
          ],
          "example": "kubectl config current-context\nkubectl get nodes -o wide\nkubectl get pods -A\nkubectl get svc -A\nkubectl describe deployment web",
          "practice": "Draw an EKS architecture showing VPC subnets, control plane, worker nodes, IAM, load balancer, CloudWatch and application Services. Compare EKS with ECS for a given team."
        }
      ],
      "course_intro": "This is a full, practical course in AWS Cloud Computing. Work through the lessons in order, run the examples in a safe lab, complete the practice task, and keep notes on what you observed."
    },
    {
      "slug": "docker",
      "title": "Docker",
      "desc": "Package applications into portable containers and operate them safely.",
      "tags": "Images, containers, volumes",
      "code": "docker ps -a\ndocker build -t demo .\ndocker run -d -p 8080:80 demo",
      "overview": "Container build and runtime workflow",
      "objectives": [
        "Explain the purpose and architecture of Docker.",
        "Use the key tools and workflows associated with Images, containers, volumes.",
        "Apply the concepts in a safe, repeatable lab environment.",
        "Troubleshoot common issues using evidence rather than guesswork."
      ],
      "topics": [
        "Images",
        "containers",
        "volumes",
        "Core concepts and terminology",
        "Architecture and how the components interact",
        "Installation and initial configuration",
        "Common commands and configuration syntax",
        "Practical workflow and real-world use cases",
        "Security and operational best practices",
        "Troubleshooting and log inspection",
        "Revision checklist and interview preparation"
      ],
      "expanded_code": "docker build -t opsforge-demo:1.0 .\ndocker run -d --name web -p 8080:80 opsforge-demo:1.0\ndocker ps\ndocker logs web\ndocker inspect web",
      "exercises": [
        "Write a Dockerfile for a static Nginx website.",
        "Build and tag an image, then run it with a published port.",
        "Use a named volume and confirm data persists after recreation.",
        "Diagnose an exited container using logs and inspect."
      ],
      "hints": [
        "Do not store secrets in Dockerfile layers.",
        "Use volumes for data that must survive container recreation.",
        "Prefer pinned, maintained image versions for reproducible builds."
      ],
      "interview_questions": [
        "What is the difference between an image and a container?",
        "How do CMD and ENTRYPOINT differ?"
      ],
      "quick_revision": [
        "Define Docker in your own words.",
        "Explain where it fits in a real DevOps workflow.",
        "Demonstrate at least two important commands or configuration patterns.",
        "Describe one failure scenario and a systematic way to investigate it."
      ],
      "mistakes": [
        "Do not store secrets in image layers.",
        "Do not rely on a container writable layer for persistent data.",
        "Avoid using mutable latest tags for controlled deployments."
      ],
      "course": [
        {
          "title": "Containers and Docker architecture",
          "explanation": "Containers package an application with its runtime dependencies while sharing the host operating-system kernel. Images are immutable templates; containers are running instances of images. Docker uses a client-server architecture with a daemon managing images, containers, networks and volumes.",
          "points": [
            "Image: layered, read-only template used to create containers.",
            "Container: isolated process with filesystem, network and resource settings.",
            "Dockerfile: instructions to build an image.",
            "Registry: stores and distributes images, such as Docker Hub or a private registry.",
            "Containers are not full virtual machines and share the host kernel."
          ],
          "example": "docker version\ndocker info\ndocker images\ndocker ps -a",
          "practice": "Run a small official image, inspect it, stop it and remove the container. Explain image versus container."
        },
        {
          "title": "Images, Dockerfiles and build optimization",
          "explanation": "A Dockerfile describes how to build a repeatable image. Good images are small, predictable, secure and avoid unnecessary build tools. Build context and layer caching affect performance and reproducibility.",
          "points": [
            "FROM selects a base image; WORKDIR sets the working directory; COPY adds files; RUN executes build-time commands; CMD defines the default command.",
            "Use specific image tags or digests rather than relying on mutable latest tags in production.",
            "Use .dockerignore to exclude local dependencies, secrets and irrelevant files from the build context.",
            "Combine related package operations and remove package caches where appropriate.",
            "Use multi-stage builds to keep compilers and build tools out of runtime images."
          ],
          "example": "FROM nginx:stable-alpine\nCOPY ./site/ /usr/share/nginx/html/\nEXPOSE 80\n\n# Build and inspect\ndocker build -t opsforge-site:1.0 .\ndocker image inspect opsforge-site:1.0",
          "practice": "Build a static-site image with a Dockerfile. Add .dockerignore and compare image size before and after a multi-stage or minimal-base improvement."
        },
        {
          "title": "Container lifecycle, ports and storage",
          "explanation": "Containers are disposable by design. Persistent data should live in volumes or external services rather than only in a container's writable layer. Port publishing maps host ports to container ports.",
          "points": [
            "docker run creates and starts a container; docker start restarts an existing stopped container.",
            "-d runs detached; --name assigns a stable name; -p publishes a port.",
            "Volumes persist independently of a container and are preferred for important data.",
            "Bind mounts connect a host path to a container path and are useful for development.",
            "Use docker logs, docker exec and docker inspect to investigate runtime behaviour."
          ],
          "example": "docker run -d --name web -p 8080:80 nginx:stable-alpine\ndocker ps\ndocker logs web\ncurl -I http://localhost:8080\ndocker stop web\ndocker rm web",
          "practice": "Run Nginx on host port 8080, inspect logs and test the endpoint. Mount a named volume into a disposable container."
        },
        {
          "title": "Networks, Compose and multi-container applications",
          "explanation": "Docker networks allow containers to communicate using service names. Docker Compose defines multi-container applications in a YAML file so services, networks, volumes and configuration can be started consistently.",
          "points": [
            "Bridge networks are common for containers on one Docker host; user-defined bridges provide DNS-based service discovery.",
            "Avoid hard-coding container IP addresses; use service names on shared networks.",
            "Compose uses services, images/build, ports, environment, depends_on, networks and volumes.",
            "depends_on controls startup order, not application readiness; use health checks where appropriate.",
            "Keep secrets out of committed Compose files; use secure secret-management mechanisms."
          ],
          "example": "docker network create app-net\ndocker run -d --name web --network app-net nginx:alpine\ndocker network inspect app-net\ndocker compose up -d\ndocker compose ps\ndocker compose down",
          "practice": "Create a Compose application with a web service and a database service on a private network. Persist database data with a named volume."
        },
        {
          "title": "Debugging, security and image delivery",
          "explanation": "Production container operations require resource limits, safe privileges, vulnerability management and clear observability. Image publishing should use versioned tags and a trusted registry.",
          "points": [
            "Use docker stats to inspect live resource consumption and docker inspect for configuration.",
            "Avoid privileged containers and unnecessary root execution; drop capabilities where possible.",
            "Scan images for known vulnerabilities and keep base images updated.",
            "Use health checks to report application state, but design probes to avoid excessive load.",
            "Tag and push images to a registry; never bake credentials into an image layer."
          ],
          "example": "docker stats --no-stream\ndocker inspect web\ndocker tag opsforge-site:1.0 YOUR_REGISTRY/opsforge-site:1.0\ndocker push YOUR_REGISTRY/opsforge-site:1.0",
          "practice": "Create a health check, inspect container resource usage, scan an image with an approved scanner and publish a versioned image."
        }
      ],
      "course_intro": "This is a full, practical course in Docker. Work through the lessons in order, run the examples in a safe lab, complete the practice task, and keep notes on what you observed."
    },
    {
      "slug": "jenkins",
      "title": "CI/CD & Jenkins",
      "desc": "Automate build, test and delivery workflows with pipelines.",
      "tags": "Jenkinsfile, CI/CD",
      "code": "pipeline {\n  agent any\n  stages {\n    stage('Build') { steps { echo 'Build' } }\n  }\n}",
      "overview": "Jenkins pipeline fundamentals",
      "objectives": [
        "Explain the purpose and architecture of CI/CD & Jenkins.",
        "Use the key tools and workflows associated with Jenkinsfile, CI/CD.",
        "Apply the concepts in a safe, repeatable lab environment.",
        "Troubleshoot common issues using evidence rather than guesswork."
      ],
      "topics": [
        "Jenkinsfile",
        "CI/CD",
        "Core concepts and terminology",
        "Architecture and how the components interact",
        "Installation and initial configuration",
        "Common commands and configuration syntax",
        "Practical workflow and real-world use cases",
        "Security and operational best practices",
        "Troubleshooting and log inspection",
        "Revision checklist and interview preparation",
        "GitHub Actions workflows and runners",
        "GitLab CI/CD and runners",
        "Bitbucket Pipelines",
        "Jira issues, epics, boards and workflows"
      ],
      "expanded_code": "pipeline {\n  agent any\n  stages {\n    stage('Test') { steps { sh 'echo Run tests' } }\n    stage('Package') { steps { sh 'tar -czf site.tar.gz .' } }\n  }\n}",
      "exercises": [
        "Create a pipeline job connected to a Git repository.",
        "Add checkout, test and package stages to a Jenkinsfile.",
        "Make a test fail and confirm the pipeline stops.",
        "Store a credential in Jenkins Credentials and reference its ID."
      ],
      "hints": [
        "Keep pipeline code in source control.",
        "Never print credentials in console logs.",
        "Separate build agents from privileged production environments."
      ],
      "interview_questions": [
        "What is a Jenkinsfile?",
        "What is the role of a Jenkins agent?"
      ],
      "quick_revision": [
        "Define CI/CD & Jenkins in your own words.",
        "Explain where it fits in a real DevOps workflow.",
        "Demonstrate at least two important commands or configuration patterns.",
        "Describe one failure scenario and a systematic way to investigate it."
      ],
      "mistakes": [
        "Never hardcode credentials in a Jenkinsfile.",
        "Do not run untrusted builds on privileged agents.",
        "Make pipeline failures visible instead of swallowing exit codes."
      ],
      "course": [
        {
          "title": "CI/CD concepts and Jenkins architecture",
          "explanation": "Continuous Integration (CI) integrates changes frequently and validates them through automated builds and tests. Continuous Delivery keeps software ready to release; Continuous Deployment automatically releases qualifying changes. Jenkins orchestrates pipelines using a controller and agents.",
          "points": [
            "Controller schedules work and manages configuration; agents execute builds.",
            "A pipeline is defined as code in a Jenkinsfile and stored with the project.",
            "Stages group logical phases such as checkout, build, test and deploy.",
            "Agents can be selected by labels to match required tools or environments.",
            "Keep Jenkins updated and restrict administrative access."
          ],
          "example": "pipeline {\n  agent any\n  stages {\n    stage('Build') { steps { echo 'Build application' } }\n    stage('Test') { steps { echo 'Run tests' } }\n  }\n}",
          "practice": "Draw a simple pipeline from a Git push to build, test, artifact and deployment. Identify which machine executes each stage."
        },
        {
          "title": "Installing and configuring Jenkins safely",
          "explanation": "Jenkins can run on a server or in a container. Initial setup includes Java runtime compatibility, secure administrator access, plugin selection, credentials and agent configuration. Treat Jenkins as a privileged production system.",
          "points": [
            "Use the official installation instructions for your OS and supported Java version.",
            "Restrict the web interface behind trusted network access and HTTPS.",
            "Install only required plugins and keep them updated.",
            "Use dedicated service accounts and separate controller from build workloads where practical.",
            "Back up JENKINS_HOME and test restoration."
          ],
          "example": "sudo systemctl status jenkins\nsudo journalctl -u jenkins -n 50 --no-pager\n# Example service checks; follow the current official install guide for setup.",
          "practice": "Inspect a lab Jenkins installation, identify its service account and home directory, and document a backup and restore plan."
        },
        {
          "title": "Declarative pipelines and Jenkinsfiles",
          "explanation": "A Jenkinsfile describes pipeline behaviour in version control. Declarative syntax provides a structured way to define agents, stages, steps, environment variables, options and post-build actions.",
          "points": [
            "pipeline is the root block; agent chooses where the pipeline runs.",
            "stages contains stage blocks; steps contains executable pipeline steps.",
            "environment defines variables; credentials should be referenced through Jenkins credentials binding.",
            "post handles actions such as always, success and failure.",
            "Use sh for shell commands on Unix agents and bat for Windows agents."
          ],
          "example": "pipeline {\n  agent any\n  stages {\n    stage('Checkout') { steps { checkout scm } }\n    stage('Test') { steps { sh 'echo Running tests' } }\n    stage('Package') { steps { sh 'mkdir -p dist && echo build > dist/info.txt' } }\n  }\n  post { always { echo 'Pipeline finished' } }\n}",
          "practice": "Create a Jenkinsfile with checkout, test and package stages. Commit it and run it as a Pipeline job."
        },
        {
          "title": "Credentials, agents and artifact handling",
          "explanation": "Build systems need access to source repositories, registries and deployment targets. Credentials must be stored centrally and exposed only to the steps that need them. Artifacts should be identifiable and traceable to a source commit.",
          "points": [
            "Use Jenkins Credentials rather than plaintext passwords in scripts or repositories.",
            "Bind secrets for the shortest possible scope and avoid printing them to logs.",
            "Use agent labels to route work to machines with required tools.",
            "Archive artifacts and publish test reports for traceability.",
            "Use ephemeral agents when possible to reduce contamination between builds."
          ],
          "example": "withCredentials([string(credentialsId: 'registry-token', variable: 'TOKEN')]) {\n  sh 'test -n \"$TOKEN\" && echo credential-present'\n}",
          "practice": "Configure a dummy credential in a lab Jenkins instance and verify it is not printed in console output."
        },
        {
          "title": "Webhooks, deployment and pipeline troubleshooting",
          "explanation": "A webhook can trigger a pipeline when a repository changes. Reliable delivery also needs tests, approvals, rollback strategy and post-deployment health checks. Pipeline failures should be diagnosed from stage logs and agent environment.",
          "points": [
            "Use webhooks or supported SCM integrations instead of constant polling when practical.",
            "Separate build and deploy permissions; production deployment should require controlled authorization.",
            "Promote the same tested artifact between environments rather than rebuilding different binaries.",
            "Use timeouts, retry policies and clear failure handling for unstable external operations.",
            "Check agent connectivity, tool versions, credentials, workspace permissions and network access when jobs fail."
          ],
          "example": "pipeline {\n  agent any\n  options { timeout(time: 15, unit: 'MINUTES') }\n  stages {\n    stage('Validate') { steps { sh 'git --version' } }\n    stage('Deploy') { steps { echo 'Deploy approved artifact here' } }\n  }\n}",
          "practice": "Build a pipeline triggered by a repository update. Add a validation stage and a manual approval gate before a simulated production deploy."
        },
        {
          "title": "GitHub Actions, GitLab CI and Bitbucket Pipelines",
          "explanation": "CI/CD platforms define automation as pipeline configuration stored with the repository. GitHub Actions uses workflows, jobs, steps, actions and runners. GitLab CI uses .gitlab-ci.yml and runners. Bitbucket Pipelines uses bitbucket-pipelines.yml and steps.",
          "points": [
            "GitHub Actions workflow files live under .github/workflows and are triggered by events.",
            "GitLab CI pipelines define stages and jobs in .gitlab-ci.yml; runners execute jobs.",
            "Bitbucket Pipelines defines steps and deployment environments in bitbucket-pipelines.yml.",
            "Use protected variables and environment approvals for secrets and production deployment.",
            "Choose a platform based on repository host, runner requirements, integration, governance and cost."
          ],
          "example": "name: CI\\non: [push, pull_request]\\njobs:\\n  test:\\n    runs-on: ubuntu-latest\\n    steps:\\n      - uses: actions/checkout@v4\\n      - name: Validate shell scripts\\n        run: bash -n scripts/*.sh",
          "practice": "Create a GitHub Actions workflow that checks out a repository and validates shell-script syntax. Describe the equivalent GitLab CI job."
        },
        {
          "title": "Jira and Agile delivery tracking",
          "explanation": "Jira helps teams plan and track work through projects, issues, epics, stories, tasks, bugs, boards and workflows. It complements Git and CI/CD by making work visible and connecting code changes to delivery tasks.",
          "points": [
            "An Epic groups a larger body of work; stories and tasks represent deliverable work items; bugs track defects.",
            "A workflow defines statuses and transitions such as To Do, In Progress, In Review and Done.",
            "Boards visualize work and help teams manage flow and priorities.",
            "Link commits and pull requests to issue keys when supported by integrations.",
            "Write tickets with a clear problem, acceptance criteria, owner and useful evidence."
          ],
          "example": "# Example ticket\\nTitle: Add Nginx health endpoint check\\nType: Task\\nAcceptance criteria:\\n- Pipeline checks HTTP response\\n- Failure is visible in job logs\\n- README explains local test",
          "practice": "Create a mock Jira board for a static-site deployment project. Add an epic, three tasks, one bug and clear acceptance criteria."
        }
      ],
      "course_intro": "This is a full, practical course in CI/CD & Jenkins. Work through the lessons in order, run the examples in a safe lab, complete the practice task, and keep notes on what you observed."
    },
    {
      "slug": "ansible",
      "title": "Ansible",
      "desc": "Configure systems consistently using inventories, modules and playbooks.",
      "tags": "Inventory, playbooks, roles",
      "code": "ansible all -i inventory -m ping",
      "overview": "Repeatable configuration with Ansible",
      "objectives": [
        "Explain the purpose and architecture of Ansible.",
        "Use the key tools and workflows associated with Inventory, playbooks, roles.",
        "Apply the concepts in a safe, repeatable lab environment.",
        "Troubleshoot common issues using evidence rather than guesswork."
      ],
      "topics": [
        "Inventory",
        "playbooks",
        "roles",
        "Core concepts and terminology",
        "Architecture and how the components interact",
        "Installation and initial configuration",
        "Common commands and configuration syntax",
        "Practical workflow and real-world use cases",
        "Security and operational best practices",
        "Troubleshooting and log inspection",
        "Revision checklist and interview preparation"
      ],
      "expanded_code": "ansible all -i inventory.ini -m ping\nansible-playbook -i inventory.ini site.yml --syntax-check\nansible-playbook -i inventory.ini site.yml --check --diff",
      "exercises": [
        "Create an inventory and test SSH connectivity.",
        "Write a playbook to install and start Nginx on Ubuntu.",
        "Use a handler to reload Nginx only when its config changes.",
        "Move reusable tasks into a role and protect variables with Vault."
      ],
      "hints": [
        "Check inventory host patterns before applying changes.",
        "Use check mode and diff mode before a real run.",
        "Design tasks to be idempotent."
      ],
      "interview_questions": [
        "What does idempotency mean?",
        "What is the difference between a task and a handler?"
      ],
      "quick_revision": [
        "Define Ansible in your own words.",
        "Explain where it fits in a real DevOps workflow.",
        "Demonstrate at least two important commands or configuration patterns.",
        "Describe one failure scenario and a systematic way to investigate it."
      ],
      "mistakes": [
        "Do not run playbooks against broad host patterns without checking inventory.",
        "Avoid plaintext passwords in playbooks or repositories.",
        "Prefer idempotent modules over shell commands when possible."
      ],
      "course": [
        {
          "title": "Configuration management and Ansible architecture",
          "explanation": "Configuration management keeps systems in a known desired state. Ansible is agentless for many Linux workflows and commonly connects over SSH, using inventories and modules to perform tasks. Playbooks describe automation in YAML.",
          "points": [
            "Control node runs Ansible; managed nodes are the systems being configured.",
            "Inventory defines hosts and groups; variables customize behaviour.",
            "Modules perform tasks such as package installation, file management and service control.",
            "Playbooks contain plays, hosts, become settings and tasks.",
            "Idempotency means repeating a task converges on the desired state without unnecessary changes."
          ],
          "example": "ansible --version\nansible-inventory -i inventory.ini --list\nansible all -i inventory.ini -m ping",
          "practice": "Create an inventory for two lab VMs and run the ping module. Explain why ping does not use ICMP."
        },
        {
          "title": "Inventory, SSH and privilege escalation",
          "explanation": "Inventory can be static or dynamic. Connection details, host groups and variables determine how Ansible reaches managed systems. Privilege escalation should be used only for tasks that require elevated permissions.",
          "points": [
            "INI and YAML inventory formats are supported.",
            "Group hosts by role or environment, such as webservers and databases.",
            "Use SSH keys and verify host-key settings rather than embedding passwords.",
            "become: true requests privilege escalation for tasks that need it.",
            "Keep inventory secrets in Ansible Vault or an approved secrets manager."
          ],
          "example": "[webservers]\nweb01 ansible_host=192.0.2.10 ansible_user=ubuntu\nweb02 ansible_host=192.0.2.11 ansible_user=ubuntu\n\n[webservers:vars]\nansible_python_interpreter=/usr/bin/python3",
          "practice": "Create a group-based inventory for lab machines. Test connectivity and run a read-only command with Ansible."
        },
        {
          "title": "Playbooks, tasks, handlers and variables",
          "explanation": "Playbooks define repeatable system configuration. Tasks call modules; handlers run when notified by changed tasks. Variables make playbooks reusable across environments and hosts.",
          "points": [
            "Use descriptive task names so output is readable.",
            "Handlers are commonly used to restart a service only when configuration changes.",
            "Variables can be defined in inventories, group_vars, host_vars or playbooks.",
            "Templates use Jinja2 syntax to render configuration files.",
            "Use tags to run selected parts of a playbook when appropriate."
          ],
          "example": "---\n- name: Configure web server\n  hosts: webservers\n  become: true\n  tasks:\n    - name: Install Nginx\n      ansible.builtin.apt:\n        name: nginx\n        state: present\n        update_cache: true\n    - name: Ensure Nginx is running\n      ansible.builtin.service:\n        name: nginx\n        state: started\n        enabled: true",
          "practice": "Write a playbook that installs Nginx, deploys a simple index page and ensures the service is enabled and running."
        },
        {
          "title": "Roles, templates and reusable automation",
          "explanation": "Roles organize automation into predictable directories for defaults, variables, tasks, handlers, templates and files. They make larger projects easier to reuse and maintain.",
          "points": [
            "ansible-galaxy init role_name scaffolds a role structure.",
            "defaults contains low-priority defaults; vars contains higher-priority role variables.",
            "templates stores Jinja2 templates; files stores static assets.",
            "Use handlers for reload or restart actions after configuration changes.",
            "Keep roles focused and document required variables and supported platforms."
          ],
          "example": "ansible-galaxy init nginx_role\nansible-playbook -i inventory.ini site.yml --syntax-check\nansible-playbook -i inventory.ini site.yml --check --diff",
          "practice": "Convert a simple Nginx playbook into a role with a configurable server name and template."
        },
        {
          "title": "Vault, testing and production operations",
          "explanation": "Automation can make mistakes quickly, so test changes and protect secrets. Ansible Vault encrypts sensitive data. Check mode and diff help preview many changes, although not every module fully supports them.",
          "points": [
            "ansible-vault create encrypts a new file; edit and view operate on encrypted files.",
            "Use --syntax-check before execution and --check --diff to preview supported changes.",
            "Use serial and max_fail_percentage to control rollout behaviour across hosts.",
            "Pin tested collections and roles; avoid unreviewed dependencies.",
            "Keep playbooks in Git and test in a non-production environment before rollout."
          ],
          "example": "ansible-vault create group_vars/all/vault.yml\nansible-playbook -i inventory.ini site.yml --syntax-check\nansible-playbook -i inventory.ini site.yml --check --diff\nansible-playbook -i inventory.ini site.yml",
          "practice": "Encrypt a lab password with Vault, run a syntax check and preview a playbook. Document the rollback method."
        }
      ],
      "course_intro": "This is a full, practical course in Ansible. Work through the lessons in order, run the examples in a safe lab, complete the practice task, and keep notes on what you observed."
    },
    {
      "slug": "terraform",
      "title": "Terraform",
      "desc": "Provision infrastructure through declarative configuration and state.",
      "tags": "IaC, providers, state",
      "code": "terraform init\nterraform fmt\nterraform validate\nterraform plan",
      "overview": "Infrastructure as Code workflow",
      "objectives": [
        "Explain the purpose and architecture of Terraform.",
        "Use the key tools and workflows associated with IaC, providers, state.",
        "Apply the concepts in a safe, repeatable lab environment.",
        "Troubleshoot common issues using evidence rather than guesswork."
      ],
      "topics": [
        "IaC",
        "providers",
        "state",
        "Core concepts and terminology",
        "Architecture and how the components interact",
        "Installation and initial configuration",
        "Common commands and configuration syntax",
        "Practical workflow and real-world use cases",
        "Security and operational best practices",
        "Troubleshooting and log inspection",
        "Revision checklist and interview preparation"
      ],
      "expanded_code": "terraform fmt -recursive\nterraform init\nterraform validate\nterraform plan -out=tfplan\nterraform apply tfplan",
      "exercises": [
        "Configure an AWS provider using a named profile.",
        "Create a VPC and subnet using variables and outputs.",
        "Review a plan and identify resources that will be replaced.",
        "Explore remote state and reusable modules in a lab."
      ],
      "hints": [
        "Review every plan before applying it.",
        "Never commit state files or credentials.",
        "Use remote state locking for collaborative environments."
      ],
      "interview_questions": [
        "Why does Terraform need state?",
        "What is the difference between a resource and data source?"
      ],
      "quick_revision": [
        "Define Terraform in your own words.",
        "Explain where it fits in a real DevOps workflow.",
        "Demonstrate at least two important commands or configuration patterns.",
        "Describe one failure scenario and a systematic way to investigate it."
      ],
      "mistakes": [
        "Never commit state files or cloud credentials.",
        "Review plans before applying potentially destructive changes.",
        "Avoid manual changes to Terraform-managed resources."
      ],
      "course": [
        {
          "title": "Infrastructure as Code and Terraform workflow",
          "explanation": "Infrastructure as Code defines infrastructure in version-controlled files. Terraform uses declarative configuration to compare desired infrastructure with known state and propose changes. The core workflow is init, validate, plan and apply.",
          "points": [
            "Providers implement integrations with cloud platforms and services.",
            "Resources represent infrastructure objects; data sources read existing information.",
            "Terraform configuration is declarative: describe the desired outcome rather than every imperative step.",
            "terraform init installs providers and initializes the working directory.",
            "Always review terraform plan before applying changes."
          ],
          "example": "terraform init\nterraform fmt -recursive\nterraform validate\nterraform plan",
          "practice": "Install Terraform, create a small local configuration and run format, validate and plan. Explain each stage."
        },
        {
          "title": "HCL, providers, resources and variables",
          "explanation": "Terraform uses HashiCorp Configuration Language (HCL). Blocks define providers, resources, variables, outputs and other constructs. Variables allow the same module to be reused with different inputs.",
          "points": [
            "A resource block declares an object Terraform should manage.",
            "Provider configuration selects the platform and may set a Region or endpoint.",
            "Variables have types, descriptions and optional defaults.",
            "Outputs expose useful values after apply; mark sensitive outputs when appropriate.",
            "Use locals for reusable expressions within a module."
          ],
          "example": "terraform {\n  required_providers {\n    aws = { source = \"hashicorp/aws\", version = \"~> 5.0\" }\n  }\n}\n\nvariable \"environment\" {\n  type        = string\n  description = \"Deployment environment\"\n  default     = \"dev\"\n}\n\noutput \"environment_name\" { value = var.environment }",
          "practice": "Create variables for environment and instance size, then output the selected environment. Run terraform validate."
        },
        {
          "title": "State, plan and lifecycle",
          "explanation": "Terraform state maps configuration resources to real infrastructure objects. It is critical operational data and should be protected. Plans show proposed actions; lifecycle settings influence how resources are replaced or protected.",
          "points": [
            "terraform.tfstate records resource mappings and attributes; do not edit it manually.",
            "Use remote state with locking for team workflows where supported by the backend.",
            "terraform state list and show inspect tracked resources.",
            "A plan can create, update or destroy resources; review destructive actions carefully.",
            "Lifecycle settings such as prevent_destroy and create_before_destroy affect replacement behaviour."
          ],
          "example": "terraform state list\nterraform state show RESOURCE_ADDRESS\nterraform plan -out=tfplan\nterraform show tfplan",
          "practice": "Explain why state is needed. In a disposable lab, inspect state and a saved plan without applying expensive resources."
        },
        {
          "title": "Modules, remote backends and collaboration",
          "explanation": "Modules package related resources into reusable units. A root module composes child modules and passes inputs. Remote backends support shared state and team workflows when configured with access control and locking.",
          "points": [
            "A module is a directory of Terraform configuration files.",
            "Use clear input variables and outputs as a module interface.",
            "Pin module and provider versions for repeatable runs.",
            "Remote state should have encryption, access control, versioning and locking where available.",
            "Do not commit state files, credentials or sensitive tfvars to public repositories."
          ],
          "example": "module \"network\" {\n  source = \"./modules/network\"\n  cidr   = var.vpc_cidr\n}\n\noutput \"network_id\" { value = module.network.id }",
          "practice": "Build a small reusable module with two inputs and one output. Call it from a root module."
        },
        {
          "title": "Safe operations, drift and cleanup",
          "explanation": "Infrastructure changes can affect availability and cost. Terraform plans can reveal drift between configuration, state and real infrastructure. A safe workflow includes review, controlled apply and cleanup.",
          "points": [
            "Drift occurs when real infrastructure changes outside Terraform or differs from state.",
            "terraform refresh-only plan helps review state refresh behaviour in supported workflows.",
            "Use workspaces carefully; separate accounts and state backends may be safer for strong environment isolation.",
            "Use policy checks and code review for high-impact changes.",
            "terraform destroy removes managed resources; verify the target workspace and plan before confirming."
          ],
          "example": "terraform plan -refresh-only\nterraform plan\n# Only in a disposable lab, after reviewing the plan:\nterraform destroy",
          "practice": "Make a change outside Terraform in a disposable environment, observe drift in a plan and practise safe cleanup."
        }
      ],
      "course_intro": "This is a full, practical course in Terraform. Work through the lessons in order, run the examples in a safe lab, complete the practice task, and keep notes on what you observed."
    },
    {
      "slug": "kubernetes",
      "title": "Kubernetes",
      "desc": "Deploy and operate containerized workloads with orchestration.",
      "tags": "Pods, deployments, services",
      "code": "kubectl get nodes\nkubectl get pods -A\nkubectl describe pod POD",
      "overview": "Kubernetes workload operations",
      "objectives": [
        "Explain the purpose and architecture of Kubernetes.",
        "Use the key tools and workflows associated with Pods, deployments, services.",
        "Apply the concepts in a safe, repeatable lab environment.",
        "Troubleshoot common issues using evidence rather than guesswork."
      ],
      "topics": [
        "Pods",
        "deployments",
        "services",
        "Core concepts and terminology",
        "Architecture and how the components interact",
        "Installation and initial configuration",
        "Common commands and configuration syntax",
        "Practical workflow and real-world use cases",
        "Security and operational best practices",
        "Troubleshooting and log inspection",
        "Revision checklist and interview preparation"
      ],
      "expanded_code": "kubectl get nodes -o wide\nkubectl get pods -A\nkubectl describe pod POD_NAME\nkubectl logs POD_NAME --previous\nkubectl rollout status deployment/APP",
      "exercises": [
        "Create a namespace and deploy a web app with two replicas.",
        "Expose the Deployment with a Service and test connectivity.",
        "Add readiness and liveness probes.",
        "Deploy a bad image tag, inspect events and roll back."
      ],
      "hints": [
        "A Service selector must match Pod labels.",
        "Use describe and events for Pending or ImagePullBackOff issues.",
        "Keep credentials in Secrets and apply appropriate RBAC."
      ],
      "interview_questions": [
        "What happens when you create a Deployment?",
        "How do readiness and liveness probes differ?"
      ],
      "quick_revision": [
        "Define Kubernetes in your own words.",
        "Explain where it fits in a real DevOps workflow.",
        "Demonstrate at least two important commands or configuration patterns.",
        "Describe one failure scenario and a systematic way to investigate it."
      ],
      "mistakes": [
        "Do not use latest image tags for reproducible releases.",
        "Do not put credentials in plain ConfigMaps or public manifests.",
        "Do not confuse readiness probes with liveness probes."
      ],
      "course": [
        {
          "title": "Kubernetes architecture and cluster concepts",
          "explanation": "Kubernetes orchestrates containers across a cluster. The control plane stores desired state and makes scheduling decisions; worker nodes run workloads. Kubernetes continuously reconciles actual state toward declared state.",
          "points": [
            "API server is the main control-plane entry point.",
            "etcd stores cluster state; scheduler assigns Pods to nodes; controllers reconcile resources.",
            "Kubelet manages Pods on each node; container runtime runs containers.",
            "A Pod is the smallest deployable unit and can contain one or more tightly coupled containers.",
            "kubectl communicates with the API server using the active kubeconfig context."
          ],
          "example": "kubectl version --client\nkubectl config get-contexts\nkubectl get nodes\nkubectl cluster-info",
          "practice": "Inspect a local or lab cluster. Identify the control plane, worker nodes and current kubectl context."
        },
        {
          "title": "Pods, Deployments and ReplicaSets",
          "explanation": "Pods provide the execution environment for containers. Deployments manage ReplicaSets and provide declarative updates and rollback. For most stateless applications, create a Deployment rather than a standalone Pod.",
          "points": [
            "Pod lifecycle includes scheduling, container startup, readiness and termination.",
            "Deployment declares desired replicas and a Pod template.",
            "ReplicaSet maintains the requested number of matching Pods.",
            "Labels identify objects; selectors connect controllers and Services to Pods.",
            "Use declarative YAML and kubectl apply for repeatable management."
          ],
          "example": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web\nspec:\n  replicas: 2\n  selector:\n    matchLabels: { app: web }\n  template:\n    metadata:\n      labels: { app: web }\n    spec:\n      containers:\n        - name: nginx\n          image: nginx:stable-alpine\n          ports: [{ containerPort: 80 }]",
          "practice": "Deploy two Nginx replicas, inspect Pods and ReplicaSets, then scale the Deployment and observe reconciliation."
        },
        {
          "title": "Services, DNS and application networking",
          "explanation": "Pods are ephemeral and their IPs can change. Services provide a stable virtual endpoint and select Pods using labels. Cluster DNS lets workloads reach Services by name.",
          "points": [
            "ClusterIP exposes a Service inside the cluster; NodePort exposes a port on nodes; LoadBalancer requests an external load balancer where supported.",
            "Service selectors must match Pod labels.",
            "Endpoints or EndpointSlices show backend addresses selected for a Service.",
            "NetworkPolicies can restrict Pod communication when the network plugin supports them.",
            "Ingress or Gateway API can provide HTTP routing, depending on cluster setup."
          ],
          "example": "apiVersion: v1\nkind: Service\nmetadata:\n  name: web\nspec:\n  selector:\n    app: web\n  ports:\n    - port: 80\n      targetPort: 80\n  type: ClusterIP",
          "practice": "Expose the web Deployment with a ClusterIP Service and test service-name resolution from a temporary Pod."
        },
        {
          "title": "Configuration, storage and health probes",
          "explanation": "Applications need configuration, secrets, persistent storage and health checks. Kubernetes offers ConfigMaps and Secrets for configuration, PersistentVolumes and PersistentVolumeClaims for storage, and probes for health reporting.",
          "points": [
            "ConfigMaps store non-confidential configuration; Secrets store sensitive values but still require appropriate encryption and RBAC.",
            "Mount configuration as environment variables or files, depending on application needs.",
            "PVC requests storage; a StorageClass can provision volumes dynamically.",
            "Readiness determines whether a Pod should receive traffic; liveness can trigger container restart; startup probes protect slow-starting apps.",
            "Set resource requests and limits to improve scheduling and protect node stability."
          ],
          "example": "kubectl create configmap app-config --from-literal=MODE=dev\nkubectl get configmap app-config -o yaml\nkubectl describe pod POD_NAME\nkubectl get pvc",
          "practice": "Add a ConfigMap and readiness probe to a lab Deployment. Explain how readiness differs from liveness."
        },
        {
          "title": "Rollouts, security and troubleshooting",
          "explanation": "Kubernetes operations require observability and least privilege. Troubleshooting starts with object status and events, then moves to container logs, probes, networking and resource constraints.",
          "points": [
            "kubectl rollout status and history inspect Deployment rollout progress.",
            "kubectl rollout undo can roll back a Deployment to a prior revision.",
            "Use namespaces to organize resources and RBAC to limit API permissions.",
            "Avoid privileged containers; set securityContext, non-root user and resource controls where possible.",
            "Use kubectl get, describe, logs and exec systematically; inspect events for scheduling and image errors."
          ],
          "example": "kubectl get pods -o wide\nkubectl describe pod POD_NAME\nkubectl logs POD_NAME\nkubectl get events --sort-by=.metadata.creationTimestamp\nkubectl rollout status deployment/web",
          "practice": "Break a lab Deployment with an invalid image tag, diagnose the image pull failure from events, fix it and verify rollout."
        }
      ],
      "course_intro": "This is a full, practical course in Kubernetes. Work through the lessons in order, run the examples in a safe lab, complete the practice task, and keep notes on what you observed."
    },
    {
      "slug": "monitoring",
      "title": "Monitoring & Observability",
      "desc": "Use metrics, logs, dashboards and alerts to understand system health.",
      "tags": "Prometheus, Grafana",
      "code": "curl localhost:9090/-/healthy",
      "overview": "Metrics, dashboards and alerting",
      "objectives": [
        "Explain the purpose and architecture of Monitoring & Observability.",
        "Use the key tools and workflows associated with Prometheus, Grafana.",
        "Apply the concepts in a safe, repeatable lab environment.",
        "Troubleshoot common issues using evidence rather than guesswork."
      ],
      "topics": [
        "Prometheus",
        "Grafana",
        "Core concepts and terminology",
        "Architecture and how the components interact",
        "Installation and initial configuration",
        "Common commands and configuration syntax",
        "Practical workflow and real-world use cases",
        "Security and operational best practices",
        "Troubleshooting and log inspection",
        "Revision checklist and interview preparation"
      ],
      "expanded_code": "up\nrate(node_cpu_seconds_total{mode!=\"idle\"}[5m])\nnode_memory_MemAvailable_bytes\nnode_filesystem_avail_bytes",
      "exercises": [
        "Run Prometheus and Node Exporter in a lab.",
        "Add the exporter as a scrape target and confirm it is UP.",
        "Build Grafana panels for CPU, memory and disk.",
        "Create an actionable alert with a response runbook."
      ],
      "hints": [
        "Use rate for counters over a time window.",
        "Avoid high-cardinality labels and noisy alerts.",
        "Every alert should have an owner and a response action."
      ],
      "interview_questions": [
        "What is the difference between a counter and gauge?",
        "What are logs, metrics and traces?"
      ],
      "quick_revision": [
        "Define Monitoring & Observability in your own words.",
        "Explain where it fits in a real DevOps workflow.",
        "Demonstrate at least two important commands or configuration patterns.",
        "Describe one failure scenario and a systematic way to investigate it."
      ],
      "mistakes": [
        "Avoid high-cardinality labels that increase storage cost.",
        "Do not create alerts without an owner and response action.",
        "Use rate for counters rather than treating cumulative totals as current rates."
      ],
      "course": [
        {
          "title": "Observability: metrics, logs and traces",
          "explanation": "Observability helps explain system behaviour from its outputs. Metrics are numerical measurements over time, logs are timestamped event records, and traces show a request's path across services. Together they help detect and diagnose incidents.",
          "points": [
            "Metrics are suited to trends and alert thresholds; logs provide detailed event context.",
            "Traces reveal latency and dependencies across distributed services.",
            "Golden signals include latency, traffic, errors and saturation.",
            "Monitoring detects symptoms; observability helps investigate causes.",
            "Use consistent timestamps, service names and environment labels."
          ],
          "example": "# Linux host signals\nuptime\nfree -h\ndf -h\nps aux --sort=-%cpu | head",
          "practice": "Choose useful metrics for a web service and describe what each could reveal during an incident."
        },
        {
          "title": "Prometheus metrics and alerting concepts",
          "explanation": "Prometheus collects time-series metrics by scraping HTTP endpoints. PromQL queries those metrics, while alerting rules evaluate conditions and can send notifications through Alertmanager.",
          "points": [
            "A time series is identified by its metric name and label set.",
            "Exporters expose metrics for systems that do not provide Prometheus-native metrics.",
            "Avoid high-cardinality labels such as unique request IDs.",
            "Use rate() for per-second counter rates over a time window.",
            "Alerts should include severity, service, summary and actionable context."
          ],
          "example": "# PromQL examples\nup\nrate(http_requests_total[5m])\n100 * (1 - avg by (instance) (rate(node_cpu_seconds_total{mode=\"idle\"}[5m])))",
          "practice": "Write three PromQL queries: target availability, request rate and CPU utilization. Explain the labels used."
        },
        {
          "title": "Grafana dashboards and meaningful visualization",
          "explanation": "Dashboards turn metrics into views that support operational decisions. A good dashboard answers a specific question, shows trends and avoids overwhelming users with unrelated panels.",
          "points": [
            "Use a dashboard per service or operational concern rather than one giant dashboard.",
            "Show units, legends, thresholds and meaningful time ranges.",
            "Use variables to filter environment, cluster or service.",
            "Display service-level indicators such as request success and latency percentiles.",
            "Avoid dashboards that rely on a single average and hide outliers."
          ],
          "example": "# Example dashboard panel ideas\n# 1. Request rate by route\n# 2. Error ratio by service\n# 3. p95 latency over time\n# 4. CPU and memory saturation",
          "practice": "Design a service dashboard with traffic, error ratio, p95 latency and resource saturation panels."
        },
        {
          "title": "Logs, tracing and incident investigation",
          "explanation": "Logs and traces help connect a symptom to a cause. Structured logs make fields searchable, while distributed tracing links spans across service boundaries. Incident response should preserve evidence and communicate clearly.",
          "points": [
            "Prefer structured logs with timestamp, severity, service, request ID and message.",
            "Do not log passwords, tokens, personal data or other secrets.",
            "Trace context should propagate across service calls to connect spans.",
            "Correlate timestamps across metrics, logs and traces.",
            "Create a timeline of symptoms, changes, investigation and recovery during an incident."
          ],
          "example": "journalctl -u nginx --since \"30 minutes ago\" --no-pager\ngrep -iE 'error|failed|timeout' /var/log/nginx/error.log | tail -n 30",
          "practice": "Investigate a simulated slow request. Correlate service logs with request latency and write a short incident timeline."
        },
        {
          "title": "SLOs, alert quality and operational response",
          "explanation": "Service Level Indicators measure user-facing behaviour; Service Level Objectives define targets for those indicators. Alerting should focus on actionable symptoms and user impact rather than every unusual metric.",
          "points": [
            "Availability and latency are common SLIs; define measurement windows and exclusions explicitly.",
            "An SLO is an internal reliability target; an SLA is a formal customer commitment with consequences.",
            "Error budgets represent the acceptable unreliability implied by an SLO.",
            "Page on urgent user-impacting symptoms; use tickets for lower-priority issues.",
            "After incidents, document contributing factors and follow-up actions without blame."
          ],
          "example": "# Example SLO calculation\n# SLO target: 99.9% successful requests in 30 days\n# Error budget: 0.1% unsuccessful requests\n# Track burn rate over short and long windows",
          "practice": "Define an availability SLI and 30-day SLO for a sample web service. Propose one page-worthy alert and one ticket-worthy alert."
        }
      ],
      "course_intro": "This is a full, practical course in Monitoring & Observability. Work through the lessons in order, run the examples in a safe lab, complete the practice task, and keep notes on what you observed."
    },
    {
      "slug": "devsecops",
      "title": "DevSecOps",
      "desc": "Build security checks into development and delivery workflows.",
      "tags": "IAM, scanning, secrets",
      "code": "# Example pipeline checks\n# lint -> test -> scan -> package -> deploy",
      "overview": "Security throughout delivery",
      "objectives": [
        "Explain the purpose and architecture of DevSecOps.",
        "Use the key tools and workflows associated with IAM, scanning, secrets.",
        "Apply the concepts in a safe, repeatable lab environment.",
        "Troubleshoot common issues using evidence rather than guesswork."
      ],
      "topics": [
        "IAM",
        "scanning",
        "secrets",
        "Core concepts and terminology",
        "Architecture and how the components interact",
        "Installation and initial configuration",
        "Common commands and configuration syntax",
        "Practical workflow and real-world use cases",
        "Security and operational best practices",
        "Troubleshooting and log inspection",
        "Revision checklist and interview preparation"
      ],
      "expanded_code": "# Example delivery checks:\n# 1. Unit tests and linting\n# 2. Dependency vulnerability scan\n# 3. Container image scan\n# 4. Infrastructure configuration scan\n# 5. Review findings before release",
      "exercises": [
        "Remove a hardcoded secret from a sample repo and rotate it.",
        "Add dependency scanning to a CI workflow.",
        "Scan a container image and document remediation.",
        "Review an IAM policy and reduce permissions to the minimum required."
      ],
      "hints": [
        "A private repository does not make committed secrets safe.",
        "Prioritize findings using severity and actual exposure.",
        "Use short-lived credentials and restrict CI job permissions."
      ],
      "interview_questions": [
        "What does shift-left security mean?",
        "How should a leaked cloud access key be handled?"
      ],
      "quick_revision": [
        "Define DevSecOps in your own words.",
        "Explain where it fits in a real DevOps workflow.",
        "Demonstrate at least two important commands or configuration patterns.",
        "Describe one failure scenario and a systematic way to investigate it."
      ],
      "mistakes": [
        "Do not assume private repositories protect committed secrets.",
        "Do not ignore scanner findings without assessing risk.",
        "Avoid giving CI jobs broad administrator permissions."
      ],
      "course": [
        {
          "title": "DevSecOps foundations and threat modelling",
          "explanation": "DevSecOps integrates security into planning, development, delivery and operations. It aims to find and address risk early while keeping delivery repeatable. Threat modelling helps teams identify assets, trust boundaries, threats and mitigations.",
          "points": [
            "Security is a shared responsibility across developers, operators and security specialists.",
            "Identify assets, entry points, data flows and trust boundaries before selecting controls.",
            "Use least privilege, secure defaults and defence in depth.",
            "Threat modelling considers confidentiality, integrity and availability.",
            "Automate repeatable checks, but retain human review for high-impact decisions."
          ],
          "example": "# Example security questions\n# What data is sensitive?\n# Who can access this endpoint?\n# Where are secrets stored?\n# What happens if this dependency is compromised?",
          "practice": "Draw a data-flow diagram for a simple web app and identify at least five threats with mitigations."
        },
        {
          "title": "Linux, network and cloud hardening",
          "explanation": "Hardening reduces attack surface through secure configuration, patching, access control and monitoring. Controls should be based on the system's role and risk rather than copied blindly.",
          "points": [
            "Patch operating systems and dependencies through a tested maintenance process.",
            "Disable unused services and close unnecessary network paths.",
            "Use SSH keys, restricted administrative access and MFA where supported.",
            "Apply cloud IAM least privilege and avoid public exposure by default.",
            "Back up important data and verify that restoration works."
          ],
          "example": "sudo apt update\nsudo apt list --upgradable\nss -tulpn\nsudo ufw status verbose\nsudo systemctl --type=service --state=running",
          "practice": "Review a lab VM's listening services, firewall rules, users and update status. Propose safe hardening changes."
        },
        {
          "title": "Secrets, dependencies and software supply chain",
          "explanation": "Secrets include passwords, API keys, tokens and private keys. Dependency and supply-chain security focuses on knowing what software is included, where it came from and whether it has known vulnerabilities or tampering risks.",
          "points": [
            "Never store secrets in Git, container images, logs or client-side JavaScript.",
            "Use a secrets manager or protected CI credential store and rotate exposed credentials.",
            "Pin dependencies and review updates; maintain a software bill of materials where practical.",
            "Use trusted registries and verify image provenance and signatures when available.",
            "Scan dependencies and container images, then prioritize remediation by exploitability and impact."
          ],
          "example": "# Find accidentally tracked secret-like files before commit\ngit status --short\ngit grep -n -I -E 'API_KEY|SECRET|PASSWORD' || true\n# Example: inspect image metadata\ndocker image inspect nginx:stable-alpine",
          "practice": "Add secret files to .gitignore, inspect a repository for accidental secret strings and document a credential-rotation procedure."
        },
        {
          "title": "Secure CI/CD and application testing",
          "explanation": "Security checks can be integrated into the pipeline: static analysis, dependency scanning, container scanning, infrastructure policy checks and dynamic tests. Pipeline permissions should prevent untrusted changes from accessing production secrets.",
          "points": [
            "SAST analyses source code; DAST tests a running application; SCA reviews third-party dependencies.",
            "Use isolated build agents and restrict access to deployment credentials.",
            "Run checks early and provide actionable reports to developers.",
            "Protect release branches and require review for workflow changes.",
            "Treat scanner findings as risk signals; validate false positives and prioritize fixes."
          ],
          "example": "# Illustrative pipeline stages\n# checkout -> unit tests -> SAST -> dependency scan\n# -> build image -> image scan -> approval -> deploy",
          "practice": "Design a pipeline with source checks, dependency scan and image scan. Specify which stages can access deployment credentials."
        },
        {
          "title": "Vulnerability management, response and compliance",
          "explanation": "Security operations require an inventory, prioritization, remediation, verification and evidence. A vulnerability is not managed merely because a scanner produced a report; teams need ownership and deadlines.",
          "points": [
            "Prioritize by severity, exploitability, exposure, asset importance and available mitigations.",
            "Track findings with owner, affected version, due date, status and evidence of closure.",
            "Have an incident process for containment, investigation, eradication, recovery and lessons learned.",
            "Audit logs and change records support investigations and compliance.",
            "Use recurring reviews to improve controls and reduce repeated findings."
          ],
          "example": "# Example vulnerability workflow\n# detect -> validate -> prioritize -> assign\n# -> patch/mitigate -> retest -> close with evidence",
          "practice": "Create a mock vulnerability register with three findings. Assign owners, risk levels, remediation steps and verification evidence."
        }
      ],
      "course_intro": "This is a full, practical course in DevSecOps. Work through the lessons in order, run the examples in a safe lab, complete the practice task, and keep notes on what you observed."
    },
    {
      "slug": "ai-devops",
      "title": "AI for DevOps Engineering",
      "desc": "Use AI assistants responsibly for troubleshooting, infrastructure drafting, security reviews, automation and technical documentation.",
      "tags": "ChatGPT, Claude, Amazon Q, GitHub Copilot",
      "code": "Prompt → Draft → Review → Test → Document",
      "overview": "Practical AI integration for cloud and DevOps workflows, aligned with Phase 3 of the course syllabus.",
      "objectives": [
        "Explain where AI assistants help and where human verification is essential.",
        "Write precise prompts for infrastructure and troubleshooting tasks.",
        "Use AI to support Linux, networking and AWS investigations safely.",
        "Review generated IaC, IAM policies, scripts and pipeline configuration.",
        "Use AI-assisted tests and documentation without exposing secrets."
      ],
      "topics": [
        "Prompt engineering for engineers",
        "ChatGPT for Linux administration and Bash",
        "Claude for large-context project and log analysis",
        "Amazon Q for AWS console guidance and troubleshooting",
        "GitHub Copilot for Bash, Python, Node.js and YAML",
        "Terraform and CloudFormation drafting",
        "IAM and security-group review",
        "Unit test generation and code refactoring",
        "Documentation automation",
        "AI safety, privacy and verification"
      ],
      "expanded_code": "# A reliable AI-assisted engineering loop\\n# 1. Gather evidence\\n# 2. Remove secrets and sensitive data\\n# 3. Ask for hypotheses and read-only checks\\n# 4. Review the proposed change\\n# 5. Test in a disposable environment\\n# 6. Document the result",
      "exercises": [
        "Ask an AI assistant to explain a sanitized Linux service error and verify its suggested diagnosis.",
        "Draft a Terraform resource with AI, then run fmt, validate and plan and inspect every change.",
        "Review a sample IAM policy for excessive permissions and propose a least-privilege version.",
        "Use an IDE assistant to generate tests for a Bash or Python utility and verify the tests.",
        "Ask an assistant to convert a small Docker Compose design into Kubernetes manifests, then validate the manifests."
      ],
      "hints": [
        "Never provide access keys, passwords, tokens or private keys to an AI assistant.",
        "Ask for assumptions and missing information explicitly.",
        "Prefer read-only diagnostic steps before state-changing commands.",
        "Use official documentation to confirm service-specific details.",
        "Treat AI output as a draft, not as authority."
      ],
      "mistakes": [
        "Copying generated commands without understanding their impact.",
        "Allowing an assistant to invent resource IDs, account details or configuration values.",
        "Pasting secrets or confidential logs into prompts.",
        "Applying generated infrastructure without reviewing cost and destroy actions.",
        "Assuming generated code is correct because it looks professional."
      ],
      "quick_revision": [
        "I can write a context-rich prompt.",
        "I can sanitize logs and configuration before sharing.",
        "I verify AI-generated scripts and IaC.",
        "I review IAM policies for least privilege.",
        "I test generated code and document the outcome."
      ],
      "interview_questions": [
        "How can AI help a DevOps engineer?",
        "Why must AI-generated Terraform be reviewed?",
        "How would you use AI to troubleshoot an EC2-to-RDS connection issue?",
        "What information should never be pasted into an AI prompt?",
        "How can AI help with unit tests and documentation?"
      ],
      "course": [
        {
          "title": "AI in the DevOps engineering workflow",
          "explanation": "AI assistants can accelerate drafting, explanation, debugging and documentation, but they do not replace engineering judgement. Use them as a second pair of eyes: provide relevant context, request a bounded output, validate every claim and test generated changes in a safe environment.",
          "points": [
            "Use AI for first drafts of scripts, Terraform, CloudFormation, pipeline YAML and documentation.",
            "Provide OS, tool versions, error output, expected behaviour and constraints in prompts.",
            "Ask for assumptions, risks, tests and rollback steps—not just a code snippet.",
            "Never paste credentials, private keys, customer data or confidential logs into an unapproved tool.",
            "Treat generated commands as untrusted until reviewed and tested."
          ],
          "example": "Task: Explain this systemd failure.\nContext: Ubuntu 24.04, service name nginx.\nEvidence: [paste sanitized journal output]\nExpected: service should start and listen on TCP 80.\nAsk: list likely causes, safe read-only checks first, then propose a fix and verification steps.",
          "practice": "Take a harmless Linux error from a lab, remove sensitive information, ask an AI assistant for a diagnosis, then independently verify its suggested commands and write down which suggestions were correct."
        },
        {
          "title": "Prompt engineering for infrastructure tasks",
          "explanation": "A strong engineering prompt defines the role, environment, objective, constraints, inputs and acceptance criteria. Iterative prompting reduces ambiguity and makes AI output easier to review.",
          "points": [
            "State the target platform and versions (for example Ubuntu 24.04, Terraform provider version, AWS Region).",
            "Separate the goal from constraints such as cost, security, permitted ports and availability requirements.",
            "Ask for a small change rather than an entire production architecture in one step.",
            "Request explanations for each resource, command and permission.",
            "Ask the assistant to identify missing information instead of inventing values."
          ],
          "example": "You are reviewing an AWS design.\nGoal: host a static site with S3 and CloudFront.\nConstraints: private S3 origin, HTTPS, least privilege, low-cost lab.\nDeliver: architecture outline, request flow, required resources, risks, validation checklist and cleanup steps.\nDo not invent account IDs, domains or secrets.",
          "practice": "Write two prompts for the same cloud task: one vague and one with context and acceptance criteria. Compare the outputs and identify unsupported assumptions."
        },
        {
          "title": "AI-assisted Linux, networking and cloud troubleshooting",
          "explanation": "AI can help interpret logs, suggest diagnostic sequences and explain cloud errors. A useful workflow begins with evidence collection, separates layers and avoids destructive fixes until the cause is understood.",
          "points": [
            "For Linux, provide sanitized journalctl output, service state and recent changes.",
            "For networking, distinguish DNS, route, security group, NACL, port, TLS and application failures.",
            "For AWS, provide relevant resource relationships and sanitized error messages—not access keys.",
            "Ask for read-only checks before changes, then verify with an observable success condition.",
            "Use Amazon Q for AWS-contextual guidance where available; independently check current service behaviour and permissions."
          ],
          "example": "# Collect evidence before changing configuration\nsystemctl status nginx --no-pager\njournalctl -u nginx -n 50 --no-pager\nss -tulpn\ncurl -v http://127.0.0.1/\nip route",
          "practice": "Simulate an EC2-to-RDS connectivity issue in a diagram or lab. Ask an AI assistant for a layered checklist, then validate each layer: DNS, route, security group, database listener, credentials and database health."
        },
        {
          "title": "AI for Terraform, CloudFormation and security review",
          "explanation": "AI can draft infrastructure templates and review policies, but generated IaC can create expensive, public or over-permissive resources. Use static validation, plans, policy checks and human review before deployment.",
          "points": [
            "Ask for Terraform or CloudFormation drafts with explicit resource scope and naming conventions.",
            "Run terraform fmt, validate and plan; review every create, update and destroy action.",
            "Review IAM Action and Resource scope; avoid wildcard permissions unless justified.",
            "Ask for threat analysis and least-privilege alternatives, then compare with official service documentation.",
            "Do not apply generated infrastructure until cost, region, exposure and teardown are understood."
          ],
          "example": "terraform fmt -recursive\nterraform validate\nterraform plan -out=tfplan\nterraform show tfplan\n# Review the plan before any apply.",
          "practice": "Generate a minimal IAM policy draft for read-only access to one lab resource. Review each action, resource and condition. Run a policy simulator or equivalent review before use."
        },
        {
          "title": "Copilot, code generation, tests and documentation",
          "explanation": "IDE assistants can autocomplete Bash, Python and application code, explain unfamiliar logic, suggest refactors and draft tests. Their output still needs tests, code review and clear ownership.",
          "points": [
            "Use Copilot-style assistants for boilerplate, test cases, refactoring and YAML authoring.",
            "Ask for unit tests that cover normal, boundary and failure cases.",
            "Review generated shell scripts for quoting, error handling, privilege use and destructive commands.",
            "Use AI to draft README files, API docs and architecture notes, then verify accuracy.",
            "Keep generated changes in Git so they can be reviewed, tested and reverted."
          ],
          "example": "# A safe review loop\n# 1. Ask for a small code change\n# 2. Inspect the diff\ngit diff\n# 3. Run project tests\n# 4. Review the output and commit only verified changes\ngit status",
          "practice": "Use an IDE assistant to generate tests for a small function or script. Intentionally introduce one bug and confirm that the tests detect it."
        }
      ],
      "course_intro": "Learn to use AI as an engineering assistant across cloud, Linux, automation and delivery workflows. Every output must be reviewed, tested and owned by the engineer."
    }
  ],
  "questions": [
    {
      "cat": "Linux",
      "level": "Beginner",
      "q": "What is the purpose of the Linux filesystem hierarchy?",
      "a": "It defines standard locations for system files, user data, configuration, logs and mounted filesystems. For example, /etc stores configuration and /var/log stores logs."
    },
    {
      "cat": "Linux",
      "level": "Intermediate",
      "q": "How would you investigate a server running out of disk space?",
      "a": "Start with df -h to identify the full filesystem, then use du to locate large directories. Inspect logs and temporary files, confirm what is safe to remove, and check inode usage with df -i."
    },
    {
      "cat": "AWS",
      "level": "Beginner",
      "q": "What is an Availability Zone?",
      "a": "An Availability Zone is an isolated location within an AWS Region, designed to reduce the impact of failures and support highly available architectures."
    },
    {
      "cat": "Docker",
      "level": "Beginner",
      "q": "What is the difference between an image and a container?",
      "a": "An image is an immutable template containing an application and its dependencies. A container is a running or stopped instance created from an image."
    },
    {
      "cat": "Networking",
      "level": "Intermediate",
      "q": "What happens when you open a website in a browser?",
      "a": "The browser resolves the domain through DNS, establishes a connection, negotiates TLS for HTTPS, sends an HTTP request and renders the response."
    },
    {
      "cat": "CI/CD",
      "level": "Advanced",
      "q": "How would you troubleshoot a failed Jenkins pipeline?",
      "a": "Identify the failed stage and inspect console output, recent commits, credentials, agent health, dependency availability and environment differences. Reproduce the failing step before changing the pipeline."
    },
    {
      "cat": "Kubernetes",
      "level": "Advanced",
      "q": "What would you check if a Pod is stuck in Pending?",
      "a": "Use kubectl describe pod to inspect events. Check resource requests, node capacity, taints and tolerations, node selectors, PVC binding and scheduling constraints."
    },
    {
      "cat": "Shell Scripting",
      "level": "Beginner",
      "q": "Why should scripts quote variables?",
      "a": "Quoting prevents word splitting and pathname expansion, making values containing spaces or wildcard characters behave predictably."
    },
    {
      "cat": "Linux",
      "level": "Beginner",
      "q": "What is the difference between a process and a service?",
      "a": "A process is a running program with a PID. A service is usually a long-running application managed by an init system such as systemd. A service can be active or inactive and may be configured to start at boot."
    },
    {
      "cat": "Linux",
      "level": "Intermediate",
      "q": "A Linux server is slow. How do you investigate?",
      "a": "Check uptime and load average, then inspect CPU and memory with top or free -h. Check disk space with df -h and I/O symptoms, identify resource-heavy processes, inspect service logs and correlate the issue with recent changes."
    },
    {
      "cat": "Linux",
      "level": "Intermediate",
      "q": "What is the difference between chmod and chown?",
      "a": "chmod changes permission bits for owner, group and others. chown changes file ownership and optionally group ownership. Use least privilege and verify the result with ls -l or stat."
    },
    {
      "cat": "Shell Scripting",
      "level": "Beginner",
      "q": "Why should Bash variables be quoted?",
      "a": "Quoting prevents word splitting and pathname expansion. For example, \"$file\" preserves a filename containing spaces as one argument."
    },
    {
      "cat": "Shell Scripting",
      "level": "Intermediate",
      "q": "What does set -Eeuo pipefail do?",
      "a": "It enables error-exit behaviour, inheritance of ERR traps, unset-variable checks and pipeline failure propagation. Scripts should still handle expected failures explicitly and understand the implications of these options."
    },
    {
      "cat": "Shell Scripting",
      "level": "Intermediate",
      "q": "How would you make a script safe for automation?",
      "a": "Validate arguments, quote variables, use predictable paths, check command exit statuses, log useful output, avoid exposing secrets, make operations idempotent where possible and provide a safe failure path."
    },
    {
      "cat": "Git",
      "level": "Beginner",
      "q": "What is the difference between git fetch and git pull?",
      "a": "fetch downloads remote references without integrating them into the current branch. pull fetches and then integrates, commonly by merge or rebase depending on configuration."
    },
    {
      "cat": "Git",
      "level": "Intermediate",
      "q": "How do you resolve a merge conflict?",
      "a": "Inspect conflict markers, understand both intended changes, edit the file into the correct final state, run tests, stage the resolved file and complete the merge or rebase."
    },
    {
      "cat": "Networking",
      "level": "Beginner",
      "q": "What happens when you open an HTTPS website?",
      "a": "The client resolves DNS, establishes network connectivity and a TCP connection when using HTTP/1.1 or HTTP/2 over TCP, negotiates TLS, then sends an HTTP request. HTTP/3 uses QUIC over UDP."
    },
    {
      "cat": "Networking",
      "level": "Intermediate",
      "q": "A server is reachable by IP but not hostname. What do you check?",
      "a": "Investigate DNS resolution and client resolver configuration with getent or dig. Confirm the hostname's records and compare the resolved address with the expected destination."
    },
    {
      "cat": "Networking",
      "level": "Intermediate",
      "q": "What is the difference between a security group and a network ACL in AWS?",
      "a": "Security groups are stateful and attached to network interfaces/resources. Network ACLs are stateless and operate at subnet boundaries, so return traffic must be explicitly allowed."
    },
    {
      "cat": "AWS",
      "level": "Beginner",
      "q": "What is the difference between an Availability Zone and a Region?",
      "a": "A Region is a separate geographic area containing multiple isolated Availability Zones. AZs help design for fault isolation and high availability within a Region."
    },
    {
      "cat": "AWS",
      "level": "Intermediate",
      "q": "How do IAM roles differ from IAM users?",
      "a": "An IAM user is a long-term identity. A role is an identity with permissions that can be assumed to obtain temporary credentials. Roles are preferred for workloads and federated access."
    },
    {
      "cat": "AWS",
      "level": "Intermediate",
      "q": "When would you choose S3, EBS or EFS?",
      "a": "S3 is object storage accessed through APIs. EBS provides block volumes typically attached to EC2. EFS provides shared elastic file storage accessed over NFS by multiple clients."
    },
    {
      "cat": "AWS",
      "level": "Intermediate",
      "q": "How would you troubleshoot EC2 to RDS connectivity?",
      "a": "Check name resolution, routes and subnet connectivity, security-group ingress on the database port from the application security group, network ACLs, database status, listener configuration, TLS and credentials. Validate each layer independently."
    },
    {
      "cat": "AWS",
      "level": "Advanced",
      "q": "Explain Multi-AZ versus a read replica in RDS.",
      "a": "Multi-AZ is primarily an availability and failover design. A read replica is primarily used to scale read traffic and may have replication lag. Exact capabilities depend on engine and deployment mode."
    },
    {
      "cat": "Docker",
      "level": "Beginner",
      "q": "What is the difference between a Docker image and a container?",
      "a": "An image is a packaged, layered template. A container is a running or stopped instance created from an image with runtime configuration and a writable layer."
    },
    {
      "cat": "Docker",
      "level": "Intermediate",
      "q": "Why use Docker volumes?",
      "a": "Volumes persist data independently of a container lifecycle and are useful for databases or application state that must survive container replacement."
    },
    {
      "cat": "Docker",
      "level": "Intermediate",
      "q": "What is a multi-stage Docker build?",
      "a": "It uses multiple build stages so compilers and build dependencies can be used in an earlier stage while only the required runtime artifacts are copied into the final image."
    },
    {
      "cat": "Kubernetes",
      "level": "Beginner",
      "q": "What is a Pod?",
      "a": "A Pod is Kubernetes' smallest deployable unit. It can contain one or more tightly coupled containers that share network identity and can share storage volumes."
    },
    {
      "cat": "Kubernetes",
      "level": "Intermediate",
      "q": "What is the difference between readiness and liveness probes?",
      "a": "Readiness indicates whether a Pod should receive traffic. Liveness detects a stuck container and can trigger a restart. Startup probes give slow-starting applications time to initialize."
    },
    {
      "cat": "Kubernetes",
      "level": "Intermediate",
      "q": "What is the role of a Service?",
      "a": "A Service provides a stable virtual endpoint for a changing set of Pods selected by labels. It supports service discovery and traffic distribution."
    },
    {
      "cat": "CI/CD",
      "level": "Beginner",
      "q": "What is the difference between CI, continuous delivery and continuous deployment?",
      "a": "CI frequently integrates changes and runs automated validation. Continuous delivery keeps changes releasable, often with a manual production approval. Continuous deployment automatically releases qualifying changes to production."
    },
    {
      "cat": "CI/CD",
      "level": "Intermediate",
      "q": "Why store a Jenkinsfile in Git?",
      "a": "Pipeline-as-code makes the build process versioned, reviewable, repeatable and close to the application source. Changes can be reviewed and rolled back like other code."
    },
    {
      "cat": "Terraform",
      "level": "Beginner",
      "q": "Why does Terraform need a state file?",
      "a": "State maps configuration resources to real infrastructure objects and stores attributes Terraform uses to calculate future changes. It must be protected and shared safely in team environments."
    },
    {
      "cat": "Terraform",
      "level": "Intermediate",
      "q": "What is the purpose of terraform plan?",
      "a": "It compares configuration and state with observed infrastructure and shows proposed changes. Review the plan for unexpected replacement or destruction before applying."
    },
    {
      "cat": "Ansible",
      "level": "Beginner",
      "q": "What does idempotency mean in Ansible?",
      "a": "An idempotent task converges a system toward a desired state. Re-running it should not create unnecessary changes once the target state is reached."
    },
    {
      "cat": "Monitoring",
      "level": "Intermediate",
      "q": "What are metrics, logs and traces?",
      "a": "Metrics are numerical time-series measurements, logs are event records, and traces show a request's path across components. Together they help detect and diagnose distributed-system problems."
    },
    {
      "cat": "DevSecOps",
      "level": "Intermediate",
      "q": "What is the principle of least privilege?",
      "a": "Give an identity or workload only the permissions required for its task, limited to the narrowest practical actions and resources, and review those permissions over time."
    },
    {
      "cat": "AI for DevOps",
      "level": "Intermediate",
      "q": "How should you validate AI-generated infrastructure code?",
      "a": "Review assumptions and permissions, run format and static validation, inspect the plan, check exposure and cost, test in a disposable environment, and require review before production deployment."
    },
    {
      "cat": "AI for DevOps",
      "level": "Intermediate",
      "q": "What information should not be pasted into an AI assistant?",
      "a": "Do not paste passwords, access keys, tokens, private keys, confidential customer data or restricted internal information unless the tool and organizational policy explicitly authorize that use."
    },
    {
      "cat": "Scenario",
      "level": "Advanced",
      "q": "A deployment passed CI but production is returning errors. What do you do?",
      "a": "Confirm impact and scope, inspect metrics and logs, compare the release with the previous version, check dependencies and configuration, roll back if needed, verify recovery and document the incident and follow-up actions."
    },
    {
      "cat": "HR",
      "level": "Beginner",
      "q": "Tell me about yourself.",
      "a": "I am an aspiring DevOps and cloud professional with a foundation in Linux, shell scripting, Git and AWS. I enjoy understanding how systems work and building practical skills. I am looking for an opportunity to contribute, learn from real projects and grow as an engineer."
    },
    {
      "cat": "HR",
      "level": "Beginner",
      "q": "Why should we hire you as a fresher?",
      "a": "I have built a foundation in Linux, Git, scripting and cloud concepts, and I am actively strengthening it through hands-on practice. I am disciplined, willing to learn and comfortable taking feedback. I will bring curiosity, consistency and ownership to the team."
    },
    {
      "cat": "HR",
      "level": "Intermediate",
      "q": "Tell me about a technical problem you solved.",
      "a": "Use a real example and explain the situation, the investigation, the action you took and the result. Be honest about your exact contribution and what you learned; do not claim production experience you have not had."
    },
    {
      "cat": "HR",
      "level": "Intermediate",
      "q": "What do you do when you do not know an answer?",
      "a": "I clarify the requirement, identify what I already know, consult trusted documentation or teammates, test a small hypothesis and communicate progress. I would rather verify an answer than guess."
    },
    {
      "cat": "HR",
      "level": "Beginner",
      "q": "Are you comfortable learning new tools?",
      "a": "Yes. I build fundamentals first, practise with a small use case, read official documentation and then apply the tool in a project. That helps me understand why and when to use it."
    }
  ],
  "glossary": [
    {
      "term": "Kernel",
      "category": "Linux",
      "definition": "Core of the operating system that manages hardware, memory, processes and system calls.",
      "simple": "The central layer connecting software to the machine.",
      "example": "Linux kernel schedules processes."
    },
    {
      "term": "Shell",
      "category": "Linux",
      "definition": "Command interpreter used to run programs and combine commands.",
      "simple": "The place where terminal commands are interpreted.",
      "example": "Bash shell."
    },
    {
      "term": "Bash",
      "category": "Linux",
      "definition": "A Unix shell and command language used interactively and for automation.",
      "simple": "A command-line environment and scripting language.",
      "example": "#!/usr/bin/env bash"
    },
    {
      "term": "Distribution",
      "category": "Linux",
      "definition": "An operating system built around the Linux kernel with tools and package management.",
      "simple": "A complete Linux OS flavour.",
      "example": "Ubuntu."
    },
    {
      "term": "Filesystem hierarchy",
      "category": "Linux",
      "definition": "A standard organization of directories under the root directory.",
      "simple": "Where Linux keeps configuration, logs and user files.",
      "example": "/etc, /var, /home."
    },
    {
      "term": "Root directory",
      "category": "Linux",
      "definition": "The top of the filesystem tree, represented by a slash.",
      "simple": "The starting point of the filesystem.",
      "example": "cd /"
    },
    {
      "term": "Home directory",
      "category": "Linux",
      "definition": "A user's personal directory, commonly under /home.",
      "simple": "Your personal file area.",
      "example": "cd ~"
    },
    {
      "term": "Absolute path",
      "category": "Linux",
      "definition": "A path that begins at the root directory.",
      "simple": "A complete file address.",
      "example": "/etc/ssh/sshd_config"
    },
    {
      "term": "Relative path",
      "category": "Linux",
      "definition": "A path interpreted from the current working directory.",
      "simple": "An address relative to where you are.",
      "example": "../logs/app.log"
    },
    {
      "term": "Inode",
      "category": "Linux",
      "definition": "A filesystem structure storing file metadata and data block references.",
      "simple": "A file's metadata record.",
      "example": "df -i"
    },
    {
      "term": "Hard link",
      "category": "Linux",
      "definition": "A directory entry referring to the same inode as another name.",
      "simple": "Another name for the same file data.",
      "example": "ln source.txt alias.txt"
    },
    {
      "term": "Symbolic link",
      "category": "Linux",
      "definition": "A special file containing a path reference to another file or directory.",
      "simple": "A shortcut to another path.",
      "example": "ln -s /var/log/app app-log"
    },
    {
      "term": "Permission",
      "category": "Linux",
      "definition": "Read, write and execute access assigned to owner, group and others.",
      "simple": "Who can read, edit or execute a file.",
      "example": "chmod 640 config.txt"
    },
    {
      "term": "Ownership",
      "category": "Linux",
      "definition": "The user and group associated with a filesystem object.",
      "simple": "Who owns the file.",
      "example": "chown ubuntu:ubuntu file.txt"
    },
    {
      "term": "sudo",
      "category": "Linux",
      "definition": "Runs a command with privileges granted by the system's sudo policy.",
      "simple": "Run an approved command with elevated rights.",
      "example": "sudo apt update"
    },
    {
      "term": "APT",
      "category": "Linux",
      "definition": "Debian and Ubuntu package management command-line tool.",
      "simple": "Ubuntu's software installer and updater.",
      "example": "sudo apt install nginx"
    },
    {
      "term": "systemd",
      "category": "Linux",
      "definition": "A system and service manager used by many Linux distributions.",
      "simple": "Manages boot and background services.",
      "example": "systemctl status ssh"
    },
    {
      "term": "systemctl",
      "category": "Linux",
      "definition": "Utility for inspecting and controlling systemd units.",
      "simple": "Control services and other system units.",
      "example": "sudo systemctl restart nginx"
    },
    {
      "term": "journalctl",
      "category": "Linux",
      "definition": "Utility for querying the systemd journal.",
      "simple": "Read system and service logs.",
      "example": "journalctl -u nginx -n 50"
    },
    {
      "term": "Process",
      "category": "Linux",
      "definition": "A running instance of a program.",
      "simple": "A program while it is executing.",
      "example": "ps aux"
    },
    {
      "term": "PID",
      "category": "Linux",
      "definition": "Numeric process identifier assigned by the operating system.",
      "simple": "The number used to identify a process.",
      "example": "pgrep nginx"
    },
    {
      "term": "Daemon",
      "category": "Linux",
      "definition": "A background process that provides a service.",
      "simple": "A service running without an interactive terminal.",
      "example": "sshd"
    },
    {
      "term": "Cron",
      "category": "Linux",
      "definition": "Time-based job scheduler for recurring commands.",
      "simple": "Schedule a script to run automatically.",
      "example": "0 2 * * * /home/user/backup.sh"
    },
    {
      "term": "Environment variable",
      "category": "Linux",
      "definition": "A named value inherited by processes from their environment.",
      "simple": "A setting available to programs.",
      "example": "echo \"$PATH\""
    },
    {
      "term": "SSH",
      "category": "Linux",
      "definition": "Encrypted protocol for remote login and command execution.",
      "simple": "Securely access another machine.",
      "example": "ssh ubuntu@server"
    },
    {
      "term": "SSH key pair",
      "category": "Linux",
      "definition": "A public and private key used for cryptographic authentication.",
      "simple": "A key-based login method.",
      "example": "ssh-keygen -t ed25519"
    },
    {
      "term": "Pipe",
      "category": "Linux",
      "definition": "Connects one command's standard output to another command's standard input.",
      "simple": "Pass one command's result into another.",
      "example": "ps aux | grep nginx"
    },
    {
      "term": "Redirection",
      "category": "Linux",
      "definition": "Shell syntax that changes where input or output is sent.",
      "simple": "Send output to a file or stream.",
      "example": "command > output.txt"
    },
    {
      "term": "stdin",
      "category": "Linux",
      "definition": "Standard input stream, normally file descriptor zero.",
      "simple": "Where a program reads input.",
      "example": "read name"
    },
    {
      "term": "stdout",
      "category": "Linux",
      "definition": "Standard output stream, normally file descriptor one.",
      "simple": "Normal command output.",
      "example": "echo hello"
    },
    {
      "term": "stderr",
      "category": "Linux",
      "definition": "Standard error stream, normally file descriptor two.",
      "simple": "Where error messages are written.",
      "example": "command 2>error.log"
    },
    {
      "term": "Exit status",
      "category": "Linux",
      "definition": "Numeric result returned by a command; zero conventionally indicates success.",
      "simple": "A quick signal of whether a command worked.",
      "example": "echo $?"
    },
    {
      "term": "Signal",
      "category": "Linux",
      "definition": "A notification sent to a process to request or force an action.",
      "simple": "A message sent to a running process.",
      "example": "kill -TERM 1234"
    },
    {
      "term": "Swap",
      "category": "Linux",
      "definition": "Disk-backed space used to supplement physical memory.",
      "simple": "A slower overflow area for memory pages.",
      "example": "swapon --show"
    },
    {
      "term": "Load average",
      "category": "Linux",
      "definition": "Average number of runnable or uninterruptible tasks over time.",
      "simple": "A rough measure of system workload.",
      "example": "uptime"
    },
    {
      "term": "Mount",
      "category": "Linux",
      "definition": "Attaching a filesystem to a directory in the filesystem tree.",
      "simple": "Make a disk available at a folder.",
      "example": "mount /dev/sdb1 /mnt/data"
    },
    {
      "term": "Package repository",
      "category": "Linux",
      "definition": "A source from which a package manager obtains software packages.",
      "simple": "A catalogue of installable software.",
      "example": "apt-cache policy nginx"
    },
    {
      "term": "Shebang",
      "category": "Shell Scripting",
      "definition": "First script line that identifies the interpreter.",
      "simple": "Tell the OS which interpreter should run the script.",
      "example": "#!/usr/bin/env bash"
    },
    {
      "term": "Variable",
      "category": "Shell Scripting",
      "definition": "Named shell value used to store data.",
      "simple": "A reusable value in a script.",
      "example": "name='Sujal'"
    },
    {
      "term": "Command substitution",
      "category": "Shell Scripting",
      "definition": "Replaces a command expression with its output.",
      "simple": "Capture command output in a variable.",
      "example": "today=$(date +%F)"
    },
    {
      "term": "Positional parameter",
      "category": "Shell Scripting",
      "definition": "Special variable representing a script or function argument.",
      "simple": "A value passed to a script.",
      "example": "echo \"$1\""
    },
    {
      "term": "$@",
      "category": "Shell Scripting",
      "definition": "Expands to positional arguments, preserving separate words when quoted.",
      "simple": "All arguments with their boundaries kept.",
      "example": "for arg in \"$@\"; do echo \"$arg\"; done"
    },
    {
      "term": "$*",
      "category": "Shell Scripting",
      "definition": "Expands positional parameters as a single word when quoted.",
      "simple": "Arguments joined using the first character of IFS.",
      "example": "printf '%s\\n' \"$*\""
    },
    {
      "term": "$?",
      "category": "Shell Scripting",
      "definition": "Exit status of the most recently executed foreground pipeline.",
      "simple": "Check whether the last command succeeded.",
      "example": "echo $?"
    },
    {
      "term": "$#",
      "category": "Shell Scripting",
      "definition": "Number of positional parameters passed to a script or function.",
      "simple": "How many arguments were supplied.",
      "example": "echo \"$#\""
    },
    {
      "term": "Quoting",
      "category": "Shell Scripting",
      "definition": "Use of quotes to control word splitting and pathname expansion.",
      "simple": "Keep values together safely.",
      "example": "cp \"$source\" \"$destination\""
    },
    {
      "term": "Globbing",
      "category": "Shell Scripting",
      "definition": "Shell expansion of wildcard patterns such as * and ?.",
      "simple": "Match filenames using patterns.",
      "example": "printf '%s\\n' *.log"
    },
    {
      "term": "Arithmetic expansion",
      "category": "Shell Scripting",
      "definition": "Evaluates arithmetic expressions in the shell.",
      "simple": "Calculate numbers in a script.",
      "example": "total=$((a + b))"
    },
    {
      "term": "Conditional",
      "category": "Shell Scripting",
      "definition": "Runs commands depending on whether a test succeeds.",
      "simple": "Make a script choose a path.",
      "example": "if [[ -f file ]]; then echo found; fi"
    },
    {
      "term": "Loop",
      "category": "Shell Scripting",
      "definition": "Repeats commands while iterating over values or while a condition holds.",
      "simple": "Automate repeated work.",
      "example": "for f in *.log; do echo \"$f\"; done"
    },
    {
      "term": "Function",
      "category": "Shell Scripting",
      "definition": "Named reusable block of shell commands.",
      "simple": "Package repeated script logic.",
      "example": "greet(){ echo hello; }"
    },
    {
      "term": "Array",
      "category": "Shell Scripting",
      "definition": "Variable holding multiple indexed or keyed values.",
      "simple": "Keep a list of related values.",
      "example": "servers=(web db cache)"
    },
    {
      "term": "Here-document",
      "category": "Shell Scripting",
      "definition": "Redirection syntax that supplies multiple lines of input to a command.",
      "simple": "Send a block of text to a command.",
      "example": "cat <<EOF"
    },
    {
      "term": "trap",
      "category": "Shell Scripting",
      "definition": "Runs commands when a signal or shell event occurs.",
      "simple": "Perform cleanup when a script exits.",
      "example": "trap 'cleanup' EXIT"
    },
    {
      "term": "grep",
      "category": "Shell Scripting",
      "definition": "Searches input for lines matching a pattern.",
      "simple": "Find matching text in files.",
      "example": "grep -n error app.log"
    },
    {
      "term": "sed",
      "category": "Shell Scripting",
      "definition": "Stream editor for filtering and transforming text.",
      "simple": "Make scripted text edits.",
      "example": "sed 's/old/new/g' file.txt"
    },
    {
      "term": "awk",
      "category": "Shell Scripting",
      "definition": "Pattern-scanning and processing language for structured text.",
      "simple": "Extract and calculate text columns.",
      "example": "awk '{print $1}' access.log"
    },
    {
      "term": "Regular expression",
      "category": "Shell Scripting",
      "definition": "Pattern language used to describe matching text.",
      "simple": "Describe which text should match.",
      "example": "grep -E '^[0-9]+' file"
    },
    {
      "term": "Idempotency",
      "category": "Automation",
      "definition": "Repeating an operation produces the same intended end state without unnecessary changes.",
      "simple": "Running it again should not create unwanted extra work.",
      "example": "Ansible ensures a package is present."
    },
    {
      "term": "Version control",
      "category": "Git",
      "definition": "System for recording and managing changes to files over time.",
      "simple": "Keep a history of project work.",
      "example": "Git tracks source changes."
    },
    {
      "term": "Repository",
      "category": "Git",
      "definition": "Git data store containing project files, metadata and history.",
      "simple": "The project folder and its version history.",
      "example": "git init"
    },
    {
      "term": "Working tree",
      "category": "Git",
      "definition": "Checked-out files where a user makes edits.",
      "simple": "Your current project files.",
      "example": "git status"
    },
    {
      "term": "Staging area",
      "category": "Git",
      "definition": "Index that records changes selected for the next commit.",
      "simple": "Preparation area before a commit.",
      "example": "git add README.md"
    },
    {
      "term": "Commit",
      "category": "Git",
      "definition": "Recorded snapshot of staged repository changes.",
      "simple": "A named checkpoint in history.",
      "example": "git commit -m 'Add docs'"
    },
    {
      "term": "Branch",
      "category": "Git",
      "definition": "Movable reference to a line of development.",
      "simple": "A separate line of work.",
      "example": "git switch -c feature/docs"
    },
    {
      "term": "HEAD",
      "category": "Git",
      "definition": "Reference indicating the currently checked-out commit or branch.",
      "simple": "Where you currently are in Git history.",
      "example": "git log -1"
    },
    {
      "term": "Merge",
      "category": "Git",
      "definition": "Integrates histories from different branches.",
      "simple": "Bring another branch's changes together.",
      "example": "git merge feature"
    },
    {
      "term": "Rebase",
      "category": "Git",
      "definition": "Reapplies commits onto a different base commit.",
      "simple": "Replay your work on top of updated history.",
      "example": "git rebase main"
    },
    {
      "term": "Merge conflict",
      "category": "Git",
      "definition": "Condition where Git cannot automatically reconcile competing changes.",
      "simple": "Git needs help combining overlapping edits.",
      "example": "Resolve conflict markers."
    },
    {
      "term": "Remote",
      "category": "Git",
      "definition": "Named reference to another repository, often hosted on a server.",
      "simple": "A linked copy of the repository.",
      "example": "git remote -v"
    },
    {
      "term": "Clone",
      "category": "Git",
      "definition": "Creates a local repository copy from an existing repository.",
      "simple": "Download a repository and its history.",
      "example": "git clone URL"
    },
    {
      "term": "Fetch",
      "category": "Git",
      "definition": "Downloads remote objects and references without integrating them into the current branch.",
      "simple": "Update knowledge of remote changes.",
      "example": "git fetch origin"
    },
    {
      "term": "Pull",
      "category": "Git",
      "definition": "Fetches remote changes and integrates them into the current branch.",
      "simple": "Get and integrate upstream work.",
      "example": "git pull"
    },
    {
      "term": "Push",
      "category": "Git",
      "definition": "Sends local commits to a remote repository.",
      "simple": "Publish your commits.",
      "example": "git push"
    },
    {
      "term": "Stash",
      "category": "Git",
      "definition": "Temporarily saves uncommitted changes for later reapplication.",
      "simple": "Put unfinished work aside.",
      "example": "git stash push"
    },
    {
      "term": "Revert",
      "category": "Git",
      "definition": "Creates a new commit that reverses an earlier commit's changes.",
      "simple": "Undo a shared commit without rewriting history.",
      "example": "git revert HASH"
    },
    {
      "term": "Reset",
      "category": "Git",
      "definition": "Moves the current branch reference and may change index and working tree.",
      "simple": "Move a branch pointer; modes matter.",
      "example": "git reset --soft HEAD~1"
    },
    {
      "term": "Cherry-pick",
      "category": "Git",
      "definition": "Applies the change introduced by a selected commit onto the current branch.",
      "simple": "Bring one specific commit over.",
      "example": "git cherry-pick HASH"
    },
    {
      "term": "Pull request",
      "category": "GitHub",
      "definition": "Request to review and merge proposed repository changes.",
      "simple": "Ask teammates to review your branch.",
      "example": "Open a PR."
    },
    {
      "term": "Fork",
      "category": "GitHub",
      "definition": "A personal server-side copy of another repository.",
      "simple": "Your own copy to experiment with.",
      "example": "Fork a public project."
    },
    {
      "term": "GitHub Actions",
      "category": "GitHub",
      "definition": "Workflow automation integrated with GitHub repositories.",
      "simple": "Run jobs when repository events happen.",
      "example": "Run tests on push."
    },
    {
      "term": "Workflow",
      "category": "GitHub",
      "definition": "Automated process defined in a workflow file and triggered by events or schedules.",
      "simple": "A set of automated jobs.",
      "example": ".github/workflows/ci.yml"
    },
    {
      "term": "CI",
      "category": "CI/CD",
      "definition": "Continuous Integration: frequently integrating changes with automated build and test feedback.",
      "simple": "Check changes early and often.",
      "example": "Run tests on each pull request."
    },
    {
      "term": "Continuous Delivery",
      "category": "CI/CD",
      "definition": "Practice of keeping software deployable, with releases commonly requiring approval.",
      "simple": "Every change can be released safely when approved.",
      "example": "Promote a tested build to staging."
    },
    {
      "term": "Continuous Deployment",
      "category": "CI/CD",
      "definition": "Practice where changes passing required checks are automatically deployed to production.",
      "simple": "Successful changes go live automatically.",
      "example": "Deploy after all checks pass."
    },
    {
      "term": "Pipeline",
      "category": "CI/CD",
      "definition": "Automated sequence of stages that builds, tests and delivers software.",
      "simple": "A repeatable path from code to release.",
      "example": "Checkout → test → package → deploy."
    },
    {
      "term": "Artifact",
      "category": "CI/CD",
      "definition": "File or package produced by a build process.",
      "simple": "The output you can store or deploy.",
      "example": "A versioned application archive."
    },
    {
      "term": "Webhook",
      "category": "CI/CD",
      "definition": "HTTP callback sent when an event occurs in a source system.",
      "simple": "Automatically notify another system about a change.",
      "example": "GitHub notifies Jenkins on push."
    },
    {
      "term": "Jenkins controller",
      "category": "Jenkins",
      "definition": "Jenkins component coordinating jobs, configuration and agents.",
      "simple": "The central coordinator.",
      "example": "Controller schedules pipeline work."
    },
    {
      "term": "Jenkins agent",
      "category": "Jenkins",
      "definition": "Machine or process that executes build steps assigned by Jenkins.",
      "simple": "The worker that runs a job.",
      "example": "An agent with Docker installed."
    },
    {
      "term": "Jenkinsfile",
      "category": "Jenkins",
      "definition": "Text file defining a Jenkins pipeline as code.",
      "simple": "Keep pipeline instructions with source code.",
      "example": "pipeline { agent any }"
    },
    {
      "term": "Stage",
      "category": "CI/CD",
      "definition": "Logical pipeline phase grouping related steps.",
      "simple": "A named section of pipeline work.",
      "example": "stage('Test')"
    },
    {
      "term": "Networking",
      "category": "Networking",
      "definition": "Practice of connecting devices and systems to exchange data.",
      "simple": "How machines communicate.",
      "example": "Client connects to web server."
    },
    {
      "term": "IP address",
      "category": "Networking",
      "definition": "Numerical address assigned to a network interface for IP communication.",
      "simple": "A network address for a device.",
      "example": "192.0.2.10"
    },
    {
      "term": "IPv4",
      "category": "Networking",
      "definition": "32-bit Internet Protocol addressing system commonly written as four decimal octets.",
      "simple": "The familiar dotted IP format.",
      "example": "192.168.1.10"
    },
    {
      "term": "IPv6",
      "category": "Networking",
      "definition": "128-bit Internet Protocol addressing system with a vastly larger address space.",
      "simple": "A newer, much larger IP address format.",
      "example": "2001:db8::1"
    },
    {
      "term": "CIDR",
      "category": "Networking",
      "definition": "Notation representing an IP network and prefix length.",
      "simple": "Shows how many leading bits define a network.",
      "example": "10.0.0.0/16"
    },
    {
      "term": "Subnet",
      "category": "Networking",
      "definition": "Logical subdivision of an IP network.",
      "simple": "A smaller network inside a larger range.",
      "example": "10.0.1.0/24"
    },
    {
      "term": "Default gateway",
      "category": "Networking",
      "definition": "Router used to forward traffic destined outside the local network.",
      "simple": "The next hop for other networks.",
      "example": "ip route"
    },
    {
      "term": "MAC address",
      "category": "Networking",
      "definition": "Link-layer address associated with a network interface.",
      "simple": "Address used on the local network link.",
      "example": "ip link"
    },
    {
      "term": "ARP",
      "category": "Networking",
      "definition": "Protocol mapping IPv4 addresses to link-layer addresses on a local network.",
      "simple": "Find the local hardware address for an IP.",
      "example": "ip neigh"
    },
    {
      "term": "DNS",
      "category": "Networking",
      "definition": "System mapping domain names to records such as IP addresses.",
      "simple": "Translate names into network information.",
      "example": "dig example.com"
    },
    {
      "term": "A record",
      "category": "Networking",
      "definition": "DNS record mapping a name to an IPv4 address.",
      "simple": "A domain's IPv4 destination.",
      "example": "example.com A 192.0.2.1"
    },
    {
      "term": "AAAA record",
      "category": "Networking",
      "definition": "DNS record mapping a name to an IPv6 address.",
      "simple": "A domain's IPv6 destination.",
      "example": "dig AAAA example.com"
    },
    {
      "term": "CNAME",
      "category": "Networking",
      "definition": "DNS record aliasing one name to another canonical name.",
      "simple": "A domain-name alias.",
      "example": "www points to example.com."
    },
    {
      "term": "DHCP",
      "category": "Networking",
      "definition": "Protocol that automatically provides network configuration to clients.",
      "simple": "Automatically assign IP settings.",
      "example": "Laptop receives an IP lease."
    },
    {
      "term": "TCP",
      "category": "Networking",
      "definition": "Connection-oriented transport protocol providing ordered, reliable byte streams.",
      "simple": "Reliable data delivery with connection management.",
      "example": "HTTPS commonly uses TCP."
    },
    {
      "term": "UDP",
      "category": "Networking",
      "definition": "Connectionless transport protocol with low overhead and no built-in delivery guarantee.",
      "simple": "Send datagrams without a connection handshake.",
      "example": "DNS can use UDP."
    },
    {
      "term": "Three-way handshake",
      "category": "Networking",
      "definition": "TCP SYN, SYN-ACK and ACK exchange that establishes a connection.",
      "simple": "The opening handshake for TCP.",
      "example": "Client establishes TCP session."
    },
    {
      "term": "HTTP",
      "category": "Networking",
      "definition": "Application protocol used to transfer web resources.",
      "simple": "The request/response protocol of the web.",
      "example": "GET / HTTP/1.1"
    },
    {
      "term": "HTTPS",
      "category": "Networking",
      "definition": "HTTP protected by TLS encryption and authentication.",
      "simple": "Encrypted web communication.",
      "example": "https://example.com"
    },
    {
      "term": "TLS",
      "category": "Networking",
      "definition": "Cryptographic protocol providing confidentiality, integrity and authentication.",
      "simple": "Protect data while it travels.",
      "example": "Browser validates a certificate."
    },
    {
      "term": "NAT",
      "category": "Networking",
      "definition": "Network Address Translation changes address information as traffic passes through a device.",
      "simple": "Private hosts share or translate addresses.",
      "example": "Private subnet uses outbound NAT."
    },
    {
      "term": "Firewall",
      "category": "Networking",
      "definition": "Security control allowing or blocking network traffic based on rules.",
      "simple": "A traffic gatekeeper.",
      "example": "Allow inbound TCP 443 only."
    },
    {
      "term": "Reverse proxy",
      "category": "Networking",
      "definition": "Proxy that receives client requests and forwards them to backend servers.",
      "simple": "A front door for web services.",
      "example": "Nginx forwards to an app server."
    },
    {
      "term": "Load balancer",
      "category": "Networking",
      "definition": "Component distributing traffic across multiple backend targets.",
      "simple": "Spread requests across healthy servers.",
      "example": "ALB routes to two EC2 instances."
    },
    {
      "term": "Port",
      "category": "Networking",
      "definition": "Transport-layer number identifying an application endpoint on a host.",
      "simple": "Which service receives a connection.",
      "example": "TCP 22 is commonly SSH."
    },
    {
      "term": "Socket",
      "category": "Networking",
      "definition": "Endpoint for network communication, commonly identified by address and port.",
      "simple": "A communication endpoint.",
      "example": "ss -tulpn"
    },
    {
      "term": "Latency",
      "category": "Networking",
      "definition": "Time taken for data to travel or a request to complete.",
      "simple": "How long a response takes.",
      "example": "Measure API response time."
    },
    {
      "term": "Bandwidth",
      "category": "Networking",
      "definition": "Maximum data transfer capacity of a link over time.",
      "simple": "How much data can flow per second.",
      "example": "1 Gbps interface."
    },
    {
      "term": "Packet loss",
      "category": "Networking",
      "definition": "Failure of network packets to reach their destination.",
      "simple": "Some transmitted data never arrives.",
      "example": "Investigate with ping and path tests."
    },
    {
      "term": "Port 22",
      "category": "Networking",
      "definition": "Common TCP port assigned to Secure Shell.",
      "simple": "Remote terminal access port.",
      "example": "ssh -p 22 user@host"
    },
    {
      "term": "Port 53",
      "category": "Networking",
      "definition": "Common DNS port using UDP and sometimes TCP.",
      "simple": "DNS query and response port.",
      "example": "dig example.com"
    },
    {
      "term": "Port 80",
      "category": "Networking",
      "definition": "Common TCP port assigned to HTTP.",
      "simple": "Unencrypted web traffic port.",
      "example": "curl http://example.com"
    },
    {
      "term": "Port 443",
      "category": "Networking",
      "definition": "Common TCP port assigned to HTTPS.",
      "simple": "Encrypted web traffic port.",
      "example": "curl https://example.com"
    },
    {
      "term": "Cloud computing",
      "category": "AWS",
      "definition": "On-demand access to computing resources over a network with usage-based provisioning.",
      "simple": "Rent compute, storage and services when needed.",
      "example": "Launch an EC2 instance."
    },
    {
      "term": "IaaS",
      "category": "AWS",
      "definition": "Infrastructure as a Service provides virtualized compute, storage and networking resources.",
      "simple": "Rent infrastructure building blocks.",
      "example": "Amazon EC2."
    },
    {
      "term": "PaaS",
      "category": "AWS",
      "definition": "Platform as a Service provides a managed platform for building and running applications.",
      "simple": "Focus on app code while provider manages more platform layers.",
      "example": "Managed application platform."
    },
    {
      "term": "SaaS",
      "category": "AWS",
      "definition": "Software as a Service delivers a complete application over a network.",
      "simple": "Use finished software without managing its infrastructure.",
      "example": "Hosted email service."
    },
    {
      "term": "Region",
      "category": "AWS",
      "definition": "Separate geographic area containing multiple AWS Availability Zones.",
      "simple": "A broad AWS deployment location.",
      "example": "ap-south-1 is Mumbai."
    },
    {
      "term": "Availability Zone",
      "category": "AWS",
      "definition": "Isolated location within an AWS Region designed to provide fault isolation.",
      "simple": "A separate infrastructure failure domain.",
      "example": "Deploy across two AZs."
    },
    {
      "term": "Edge location",
      "category": "AWS",
      "definition": "Point of presence used by services such as CloudFront to serve content closer to users.",
      "simple": "Nearby delivery location for cached content.",
      "example": "CloudFront edge cache."
    },
    {
      "term": "IAM",
      "category": "AWS",
      "definition": "Identity and Access Management controls authentication and authorization for AWS resources.",
      "simple": "Who can do what in AWS.",
      "example": "Attach least-privilege policy."
    },
    {
      "term": "IAM user",
      "category": "AWS",
      "definition": "IAM identity representing a person or workload that may have long-term credentials.",
      "simple": "A named identity in an AWS account.",
      "example": "Legacy automation identity."
    },
    {
      "term": "IAM role",
      "category": "AWS",
      "definition": "IAM identity with permissions that trusted principals can assume to obtain temporary credentials.",
      "simple": "A permission set assumed when needed.",
      "example": "EC2 instance role."
    },
    {
      "term": "IAM policy",
      "category": "AWS",
      "definition": "JSON document defining allowed or denied actions on resources under specified conditions.",
      "simple": "A permission rule document.",
      "example": "Allow s3:GetObject on a path."
    },
    {
      "term": "Least privilege",
      "category": "AWS",
      "definition": "Security principle of granting only permissions required for a task.",
      "simple": "Give no more access than necessary.",
      "example": "Read-only access to one bucket."
    },
    {
      "term": "EC2",
      "category": "AWS",
      "definition": "Amazon Elastic Compute Cloud provides resizable virtual compute instances.",
      "simple": "Virtual servers in AWS.",
      "example": "Launch Ubuntu instance."
    },
    {
      "term": "AMI",
      "category": "AWS",
      "definition": "Amazon Machine Image template used to launch EC2 instances.",
      "simple": "An instance launch blueprint.",
      "example": "Approved Ubuntu AMI."
    },
    {
      "term": "Instance type",
      "category": "AWS",
      "definition": "EC2 configuration defining compute, memory, storage and networking capabilities.",
      "simple": "The size and shape of a virtual server.",
      "example": "t3.micro"
    },
    {
      "term": "EBS",
      "category": "AWS",
      "definition": "Elastic Block Store provides persistent block storage volumes for EC2.",
      "simple": "A virtual disk for an instance.",
      "example": "Attach data volume."
    },
    {
      "term": "Snapshot",
      "category": "AWS",
      "definition": "Point-in-time backup of an EBS volume.",
      "simple": "A recoverable copy of block storage.",
      "example": "Snapshot before maintenance."
    },
    {
      "term": "Elastic IP",
      "category": "AWS",
      "definition": "Static public IPv4 address allocated to an AWS account.",
      "simple": "A public address you can remap.",
      "example": "Associate with an instance."
    },
    {
      "term": "ENI",
      "category": "AWS",
      "definition": "Elastic Network Interface is a virtual network interface in a VPC.",
      "simple": "A virtual network card for AWS resources.",
      "example": "Attach secondary ENI."
    },
    {
      "term": "S3",
      "category": "AWS",
      "definition": "Amazon Simple Storage Service is an object storage service.",
      "simple": "Store files as objects in buckets.",
      "example": "aws s3 cp site/ s3://bucket/"
    },
    {
      "term": "Bucket",
      "category": "AWS",
      "definition": "Top-level container for objects in Amazon S3.",
      "simple": "A named object-storage container.",
      "example": "Create a bucket."
    },
    {
      "term": "Object",
      "category": "AWS",
      "definition": "Data item stored in S3 with content and metadata, identified by a key.",
      "simple": "A file-like item in a bucket.",
      "example": "uploads/report.pdf"
    },
    {
      "term": "Versioning",
      "category": "AWS",
      "definition": "S3 feature keeping multiple versions of an object.",
      "simple": "Recover earlier object versions.",
      "example": "Enable bucket versioning."
    },
    {
      "term": "Lifecycle rule",
      "category": "AWS",
      "definition": "S3 configuration transitioning or expiring objects based on age or filters.",
      "simple": "Automatically manage retention and storage class.",
      "example": "Expire temporary logs after 90 days."
    },
    {
      "term": "VPC",
      "category": "AWS",
      "definition": "Logically isolated virtual network in AWS.",
      "simple": "Your private network boundary in AWS.",
      "example": "Create VPC with /16 CIDR."
    },
    {
      "term": "Public subnet",
      "category": "AWS",
      "definition": "VPC subnet with a route to an Internet Gateway; resources also need suitable addressing and rules.",
      "simple": "A subnet that can have direct internet routing.",
      "example": "Public load balancer subnet."
    },
    {
      "term": "Private subnet",
      "category": "AWS",
      "definition": "VPC subnet without a direct route to an Internet Gateway.",
      "simple": "A subnet for resources not directly reachable from the internet.",
      "example": "Application instance subnet."
    },
    {
      "term": "Route table",
      "category": "AWS",
      "definition": "Set of rules directing network traffic from a subnet or gateway.",
      "simple": "A map for where packets go next.",
      "example": "0.0.0.0/0 to IGW."
    },
    {
      "term": "Internet Gateway",
      "category": "AWS",
      "definition": "VPC component enabling internet connectivity with appropriate routing and addressing.",
      "simple": "A VPC internet route attachment.",
      "example": "Attach IGW to VPC."
    },
    {
      "term": "NAT Gateway",
      "category": "AWS",
      "definition": "Managed service allowing private subnet resources to initiate outbound internet connections.",
      "simple": "Private servers can reach outside without accepting unsolicited inbound connections.",
      "example": "Private subnet default route to NAT."
    },
    {
      "term": "Security Group",
      "category": "AWS",
      "definition": "Stateful virtual firewall attached to supported resources.",
      "simple": "A resource-level traffic allowlist.",
      "example": "Allow TCP 443 from load balancer."
    },
    {
      "term": "Network ACL",
      "category": "AWS",
      "definition": "Stateless subnet-level network access control list.",
      "simple": "A subnet traffic filter with inbound and outbound rules.",
      "example": "Allow ephemeral return ports."
    },
    {
      "term": "Auto Scaling",
      "category": "AWS",
      "definition": "Capability adjusting compute instance count based on policies and demand.",
      "simple": "Add or remove servers as load changes.",
      "example": "Scale on CPU metric."
    },
    {
      "term": "CloudWatch",
      "category": "AWS",
      "definition": "AWS monitoring service for metrics, logs and alarms.",
      "simple": "Collect signals and trigger alerts.",
      "example": "Alarm on high CPU."
    },
    {
      "term": "Route 53",
      "category": "AWS",
      "definition": "AWS DNS service with routing and health-check capabilities.",
      "simple": "Manage DNS and route users to endpoints.",
      "example": "Alias record for ALB."
    },
    {
      "term": "Docker",
      "category": "Docker",
      "definition": "Platform for building, shipping and running applications in containers.",
      "simple": "Package an app with runtime dependencies.",
      "example": "docker run nginx"
    },
    {
      "term": "Image",
      "category": "Docker",
      "definition": "Read-only template containing filesystem layers and metadata used to create containers.",
      "simple": "A container blueprint.",
      "example": "nginx:stable"
    },
    {
      "term": "Container",
      "category": "Docker",
      "definition": "Isolated runnable instance created from an image.",
      "simple": "A running app package.",
      "example": "docker run -d nginx"
    },
    {
      "term": "Dockerfile",
      "category": "Docker",
      "definition": "Text file containing instructions to build a Docker image.",
      "simple": "The recipe for an image.",
      "example": "FROM nginx:alpine"
    },
    {
      "term": "Docker Engine",
      "category": "Docker",
      "definition": "Client-server technology that builds and runs containers.",
      "simple": "The core Docker runtime system.",
      "example": "dockerd manages containers."
    },
    {
      "term": "Registry",
      "category": "Docker",
      "definition": "Service that stores and distributes container images.",
      "simple": "A place to push and pull images.",
      "example": "Docker Hub."
    },
    {
      "term": "Layer",
      "category": "Docker",
      "definition": "Filesystem change set in an image build that can be reused through caching.",
      "simple": "A stacked piece of an image.",
      "example": "Dockerfile instructions create layers."
    },
    {
      "term": "Volume",
      "category": "Docker",
      "definition": "Docker-managed persistent storage independent of a container writable layer.",
      "simple": "Keep data after container replacement.",
      "example": "docker volume create dbdata"
    },
    {
      "term": "Bind mount",
      "category": "Docker",
      "definition": "Mount mapping a host path into a container.",
      "simple": "Share a host folder with a container.",
      "example": "-v ./html:/usr/share/nginx/html"
    },
    {
      "term": "Docker Compose",
      "category": "Docker",
      "definition": "Tool defining and running multi-container applications using YAML.",
      "simple": "Describe related containers together.",
      "example": "docker compose up -d"
    },
    {
      "term": "Multi-stage build",
      "category": "Docker",
      "definition": "Dockerfile pattern separating build tools from the final runtime image.",
      "simple": "Build with tools, ship only what is needed.",
      "example": "Copy binary from build stage."
    },
    {
      "term": "Orchestration",
      "category": "Kubernetes",
      "definition": "Automated deployment, scaling and management of containerized workloads.",
      "simple": "Coordinate containers across machines.",
      "example": "Kubernetes schedules pods."
    },
    {
      "term": "Cluster",
      "category": "Kubernetes",
      "definition": "Set of control-plane and worker-node components running Kubernetes.",
      "simple": "The environment that runs workloads.",
      "example": "kubectl get nodes"
    },
    {
      "term": "Control plane",
      "category": "Kubernetes",
      "definition": "Components managing cluster state and exposing the Kubernetes API.",
      "simple": "The cluster management layer.",
      "example": "API server and scheduler."
    },
    {
      "term": "Worker node",
      "category": "Kubernetes",
      "definition": "Machine that runs Pods and supporting node components.",
      "simple": "A cluster machine hosting workloads.",
      "example": "kubectl describe node"
    },
    {
      "term": "Pod",
      "category": "Kubernetes",
      "definition": "Smallest deployable Kubernetes unit containing one or more co-located containers.",
      "simple": "A wrapper for containers scheduled together.",
      "example": "kubectl get pods"
    },
    {
      "term": "Deployment",
      "category": "Kubernetes",
      "definition": "Controller managing ReplicaSets and declaratively updating Pods.",
      "simple": "Keep desired replicas and versions running.",
      "example": "kubectl create deployment web --image=nginx"
    },
    {
      "term": "ReplicaSet",
      "category": "Kubernetes",
      "definition": "Controller maintaining a specified number of matching Pod replicas.",
      "simple": "Keep enough copies of a pod alive.",
      "example": "Deployment manages ReplicaSets."
    },
    {
      "term": "Service",
      "category": "Kubernetes",
      "definition": "Abstraction providing a stable network endpoint for a set of Pods.",
      "simple": "A stable address for changing pods.",
      "example": "kubectl expose deployment web --port=80"
    },
    {
      "term": "ClusterIP",
      "category": "Kubernetes",
      "definition": "Default Service type exposing a virtual IP reachable inside the cluster.",
      "simple": "Internal-only service access.",
      "example": "Backend API service."
    },
    {
      "term": "NodePort",
      "category": "Kubernetes",
      "definition": "Service type exposing a port on each node's IP address.",
      "simple": "Expose a service through node ports.",
      "example": "Lab service endpoint."
    },
    {
      "term": "Ingress",
      "category": "Kubernetes",
      "definition": "API object managing HTTP and HTTPS routing to Services through an Ingress controller.",
      "simple": "Route hostnames and paths to services.",
      "example": "/api routes to api-service."
    },
    {
      "term": "ConfigMap",
      "category": "Kubernetes",
      "definition": "API object storing non-confidential configuration data.",
      "simple": "Keep app settings separate from images.",
      "example": "LOG_LEVEL=info."
    },
    {
      "term": "Secret",
      "category": "Kubernetes",
      "definition": "API object intended for sensitive data, subject to cluster security controls.",
      "simple": "Store credentials separately from ordinary config.",
      "example": "Mount database password."
    },
    {
      "term": "Namespace",
      "category": "Kubernetes",
      "definition": "Mechanism dividing cluster resources into logical groups.",
      "simple": "Separate teams or environments.",
      "example": "kubectl create namespace staging"
    },
    {
      "term": "PersistentVolume",
      "category": "Kubernetes",
      "definition": "Cluster storage resource provisioned statically or dynamically.",
      "simple": "A storage resource for workloads.",
      "example": "Cloud block volume."
    },
    {
      "term": "PersistentVolumeClaim",
      "category": "Kubernetes",
      "definition": "Request for storage by a workload.",
      "simple": "A pod's claim for persistent storage.",
      "example": "PVC requests 10Gi."
    },
    {
      "term": "StorageClass",
      "category": "Kubernetes",
      "definition": "Object describing storage provisioner and parameters for dynamic provisioning.",
      "simple": "A storage profile for PVCs.",
      "example": "SSD-backed class."
    },
    {
      "term": "Liveness probe",
      "category": "Kubernetes",
      "definition": "Probe used to decide whether a container should be restarted.",
      "simple": "Check if the app is stuck.",
      "example": "HTTP GET /healthz."
    },
    {
      "term": "Readiness probe",
      "category": "Kubernetes",
      "definition": "Probe indicating whether a container should receive traffic.",
      "simple": "Only send traffic when app is ready.",
      "example": "HTTP GET /ready."
    },
    {
      "term": "Helm",
      "category": "Kubernetes",
      "definition": "Package manager using charts to define and deploy Kubernetes resources.",
      "simple": "Reusable bundles of manifests.",
      "example": "helm upgrade --install app chart/"
    },
    {
      "term": "RBAC",
      "category": "Kubernetes",
      "definition": "Role-Based Access Control granting permissions through roles and bindings.",
      "simple": "Control who can do what in the cluster.",
      "example": "Bind read-only role."
    },
    {
      "term": "Prometheus",
      "category": "Monitoring",
      "definition": "Monitoring system collecting and storing time-series metrics.",
      "simple": "Scrape and query metrics.",
      "example": "Prometheus scrapes node exporter."
    },
    {
      "term": "Grafana",
      "category": "Monitoring",
      "definition": "Platform for visualizing data and building dashboards and alerts.",
      "simple": "Turn metrics into useful dashboards.",
      "example": "Graph CPU usage."
    },
    {
      "term": "Metric",
      "category": "Monitoring",
      "definition": "Numerical measurement recorded over time with labels and metadata.",
      "simple": "A value you can track over time.",
      "example": "HTTP request count."
    },
    {
      "term": "Counter",
      "category": "Monitoring",
      "definition": "Metric that only increases or resets when the process restarts.",
      "simple": "Count events over time.",
      "example": "Total requests received."
    },
    {
      "term": "Gauge",
      "category": "Monitoring",
      "definition": "Metric that can increase or decrease.",
      "simple": "A value that moves up and down.",
      "example": "Current memory usage."
    },
    {
      "term": "Histogram",
      "category": "Monitoring",
      "definition": "Metric sampling observations into buckets and tracking counts and sums.",
      "simple": "Understand distributions such as request latency.",
      "example": "Request duration buckets."
    },
    {
      "term": "PromQL",
      "category": "Monitoring",
      "definition": "Prometheus Query Language used to select and aggregate time-series data.",
      "simple": "Ask questions of Prometheus metrics.",
      "example": "rate(http_requests_total[5m])"
    },
    {
      "term": "Exporter",
      "category": "Monitoring",
      "definition": "Service exposing metrics in a format Prometheus can scrape.",
      "simple": "Translate system stats into metrics.",
      "example": "Node Exporter."
    },
    {
      "term": "Alertmanager",
      "category": "Monitoring",
      "definition": "Prometheus component grouping, routing, silencing and deduplicating alerts.",
      "simple": "Send the right alert to the right place.",
      "example": "Route critical alerts to on-call."
    },
    {
      "term": "Observability",
      "category": "Monitoring",
      "definition": "Ability to infer internal system state from logs, metrics, traces and other outputs.",
      "simple": "Understand why a system behaves as it does.",
      "example": "Correlate latency with traces."
    },
    {
      "term": "Log",
      "category": "Monitoring",
      "definition": "Timestamped record of an event produced by a system or application.",
      "simple": "A written event trail.",
      "example": "Application error log."
    },
    {
      "term": "Trace",
      "category": "Monitoring",
      "definition": "Representation of a request path through distributed services.",
      "simple": "Follow one request across services.",
      "example": "Trace an API call."
    },
    {
      "term": "SLI",
      "category": "Monitoring",
      "definition": "Service Level Indicator is a measured signal of service performance or reliability.",
      "simple": "The metric used to measure reliability.",
      "example": "Successful request ratio."
    },
    {
      "term": "SLO",
      "category": "Monitoring",
      "definition": "Service Level Objective is a target level of reliability for a service.",
      "simple": "The reliability goal the team aims to meet.",
      "example": "99.9% successful requests."
    },
    {
      "term": "DevSecOps",
      "category": "DevSecOps",
      "definition": "Approach integrating security practices into the DevOps lifecycle.",
      "simple": "Build security into software delivery.",
      "example": "Scan dependencies in CI."
    },
    {
      "term": "Shift left",
      "category": "DevSecOps",
      "definition": "Moving quality and security checks earlier in the development lifecycle.",
      "simple": "Find issues before release time.",
      "example": "Static analysis on pull requests."
    },
    {
      "term": "SAST",
      "category": "DevSecOps",
      "definition": "Static Application Security Testing analyzes source or bytecode without executing the application.",
      "simple": "Inspect code for security weaknesses.",
      "example": "Scan a pull request."
    },
    {
      "term": "DAST",
      "category": "DevSecOps",
      "definition": "Dynamic Application Security Testing tests a running application for security weaknesses.",
      "simple": "Test the live app from outside.",
      "example": "Scan a staging endpoint."
    },
    {
      "term": "SCA",
      "category": "DevSecOps",
      "definition": "Software Composition Analysis identifies third-party components and known vulnerabilities or license issues.",
      "simple": "Check dependencies you use.",
      "example": "Scan package lockfiles."
    },
    {
      "term": "SBOM",
      "category": "DevSecOps",
      "definition": "Software Bill of Materials is an inventory of components in a software artifact.",
      "simple": "A parts list for your software.",
      "example": "Generate SBOM during build."
    },
    {
      "term": "CVE",
      "category": "DevSecOps",
      "definition": "Common Vulnerabilities and Exposures identifier for a publicly disclosed vulnerability.",
      "simple": "A shared reference ID for a vulnerability.",
      "example": "Review a dependency CVE."
    },
    {
      "term": "CVSS",
      "category": "DevSecOps",
      "definition": "Common Vulnerability Scoring System used to communicate vulnerability severity.",
      "simple": "A standardized severity scoring framework.",
      "example": "Prioritize a critical finding."
    },
    {
      "term": "Secret rotation",
      "category": "DevSecOps",
      "definition": "Replacing credentials periodically or after exposure and updating dependent systems.",
      "simple": "Change keys safely and regularly.",
      "example": "Rotate a leaked access key."
    },
    {
      "term": "MFA",
      "category": "DevSecOps",
      "definition": "Multi-factor authentication requires more than one category of proof to verify identity.",
      "simple": "Use an additional sign-in factor.",
      "example": "Password plus security key."
    },
    {
      "term": "Zero trust",
      "category": "DevSecOps",
      "definition": "Security model avoiding implicit trust and continuously evaluating access.",
      "simple": "Verify explicitly rather than trust network location.",
      "example": "Require identity and device checks."
    },
    {
      "term": "Backup",
      "category": "Automation",
      "definition": "Separate copy of data used to restore information after loss or corruption.",
      "simple": "A recoverable copy of important data.",
      "example": "Daily database dump."
    },
    {
      "term": "Disaster recovery",
      "category": "Automation",
      "definition": "Plans and capabilities for restoring systems after disruptive events.",
      "simple": "How the service comes back after a major failure.",
      "example": "Restore into secondary region."
    },
    {
      "term": "RTO",
      "category": "Automation",
      "definition": "Recovery Time Objective is target maximum time to restore a service after disruption.",
      "simple": "How quickly you need to recover.",
      "example": "RTO of four hours."
    },
    {
      "term": "RPO",
      "category": "Automation",
      "definition": "Recovery Point Objective is maximum acceptable data loss measured in time.",
      "simple": "How much recent data you can afford to lose.",
      "example": "RPO of 15 minutes."
    },
    {
      "term": "Runbook",
      "category": "Automation",
      "definition": "Documented operational steps for a known task or incident.",
      "simple": "A repeatable operations guide.",
      "example": "Steps to recover a failed service."
    },
    {
      "term": "Blue-green deployment",
      "category": "CI/CD",
      "definition": "Deployment approach maintaining two environments and switching traffic between them.",
      "simple": "Prepare new version beside old one, then switch.",
      "example": "Route traffic from blue to green."
    },
    {
      "term": "Canary deployment",
      "category": "CI/CD",
      "definition": "Release strategy sending a small portion of traffic to a new version before wider rollout.",
      "simple": "Test a release with a small audience.",
      "example": "Send 5% traffic to v2."
    },
    {
      "term": "Rollback",
      "category": "CI/CD",
      "definition": "Returning an application or configuration to a previously working version.",
      "simple": "Undo a risky release.",
      "example": "Roll back failed deployment."
    },
    {
      "term": "Feature flag",
      "category": "CI/CD",
      "definition": "Runtime switch enabling or disabling application functionality without a new deployment.",
      "simple": "Turn a feature on or off separately from shipping code.",
      "example": "Enable for internal users."
    },
    {
      "term": "Configuration drift",
      "category": "Automation",
      "definition": "Difference between intended configuration and actual system state.",
      "simple": "The server changed away from the documented setup.",
      "example": "Manual firewall edit."
    },
    {
      "term": "Infrastructure as Code",
      "category": "Terraform",
      "definition": "Managing infrastructure through declarative or programmable configuration files.",
      "simple": "Describe infrastructure so it can be reviewed and recreated.",
      "example": "Terraform provisions a VPC."
    },
    {
      "term": "Provider",
      "category": "Terraform",
      "definition": "Terraform plugin interacting with a platform or service API.",
      "simple": "The integration Terraform uses.",
      "example": "hashicorp/aws provider."
    },
    {
      "term": "Resource",
      "category": "Terraform",
      "definition": "Managed infrastructure object declared in Terraform configuration.",
      "simple": "A thing Terraform creates or manages.",
      "example": "aws_instance.web"
    },
    {
      "term": "Data source",
      "category": "Terraform",
      "definition": "Terraform construct reading information about existing infrastructure.",
      "simple": "Look up something that already exists.",
      "example": "Read existing VPC ID."
    },
    {
      "term": "State",
      "category": "Terraform",
      "definition": "Terraform record mapping configuration to real infrastructure objects and tracking metadata.",
      "simple": "Terraform's record of what it manages.",
      "example": "terraform.tfstate"
    },
    {
      "term": "Backend",
      "category": "Terraform",
      "definition": "Terraform configuration determining where and how state is stored.",
      "simple": "Where Terraform keeps its state.",
      "example": "S3 remote backend."
    },
    {
      "term": "Module",
      "category": "Terraform",
      "definition": "Reusable collection of Terraform configuration files.",
      "simple": "A reusable infrastructure building block.",
      "example": "VPC module."
    },
    {
      "term": "Plan",
      "category": "Terraform",
      "definition": "Proposed set of actions to reconcile configuration and state with infrastructure.",
      "simple": "Preview changes before making them.",
      "example": "terraform plan"
    },
    {
      "term": "Apply",
      "category": "Terraform",
      "definition": "Terraform operation executing planned infrastructure changes.",
      "simple": "Make reviewed changes happen.",
      "example": "terraform apply"
    },
    {
      "term": "Inventory",
      "category": "Ansible",
      "definition": "List of managed hosts and groups with connection and host variables.",
      "simple": "The systems Ansible should manage.",
      "example": "[web] host entries."
    },
    {
      "term": "Playbook",
      "category": "Ansible",
      "definition": "YAML file describing plays and tasks to configure managed hosts.",
      "simple": "An automation recipe.",
      "example": "ansible-playbook site.yml"
    },
    {
      "term": "Task",
      "category": "Ansible",
      "definition": "Single unit of work in an Ansible play, usually invoking a module.",
      "simple": "One automation action.",
      "example": "Install nginx package."
    },
    {
      "term": "Handler",
      "category": "Ansible",
      "definition": "Task notified by other tasks and typically run once when needed.",
      "simple": "A conditional follow-up action.",
      "example": "Restart Nginx after config changes."
    },
    {
      "term": "Role",
      "category": "Ansible",
      "definition": "Reusable structure grouping tasks, handlers, templates, files and variables.",
      "simple": "A packaged automation component.",
      "example": "Web server role."
    },
    {
      "term": "Fact",
      "category": "Ansible",
      "definition": "Discovered variable describing a managed host.",
      "simple": "Information Ansible gathers about a machine.",
      "example": "ansible_facts distribution."
    },
    {
      "term": "Vault",
      "category": "Ansible",
      "definition": "Ansible feature encrypting sensitive data such as variables and files.",
      "simple": "Protect secrets used by playbooks.",
      "example": "ansible-vault encrypt secrets.yml"
    },
    {
      "term": "Template",
      "category": "Ansible",
      "definition": "Source file rendered with variables, commonly using Jinja2.",
      "simple": "Generate config files from a reusable pattern.",
      "example": "nginx.conf.j2"
    },
    {
      "term": "Ad-hoc command",
      "category": "Ansible",
      "definition": "One-off Ansible command run without writing a playbook.",
      "simple": "Quickly perform a single operation.",
      "example": "ansible all -m ping"
    }
  ],
  "projects": [
    {
      "title": "Deploy a static website with Nginx on AWS EC2",
      "level": "Beginner",
      "stack": "Linux · AWS · Nginx",
      "overview": "Launch Ubuntu EC2, connect securely, install Nginx and publish a static site.",
      "steps": [
        "Create EC2 and a key pair",
        "restrict SSH to your IP",
        "allow HTTP 80",
        "connect with SSH",
        "run apt update and install nginx",
        "copy site files to /var/www/html",
        "check systemctl status nginx",
        "test with curl and browser",
        "document and clean up resources."
      ],
      "hints": "If SSH times out, check public IP, route table, internet gateway and security group. If HTTP fails, check Nginx status, port 80 and host firewall.",
      "checks": "curl -I http://PUBLIC_IP returns HTTP response; Nginx is active; page loads externally.",
      "pitfalls": "Never open SSH to everyone for routine use. Do not use chmod 777. Terminate paid lab resources when finished.",
      "prerequisites": [
        "A disposable lab environment or account appropriate to the project",
        "Basic familiarity with the listed tools",
        "A README file to document commands, results and troubleshooting"
      ],
      "deliverable": "A GitHub-ready README with architecture, prerequisites, implementation steps, commands, screenshots, validation results and cleanup instructions."
    },
    {
      "title": "Automated Linux backup script",
      "level": "Beginner",
      "stack": "Bash · tar · cron",
      "overview": "Create timestamped compressed backups with validation, logs and scheduling.",
      "steps": [
        "Create sample source and backup directories",
        "write a Bash script with strict mode",
        "validate source and destination",
        "generate timestamp",
        "create archive with tar",
        "check exit status",
        "log result",
        "list and restore archive into a temporary folder",
        "schedule only after manual tests."
      ],
      "hints": "Use tar -czf archive.tgz -C parent folder. Quote variables and use a log function. Cron has a smaller environment than an interactive shell.",
      "checks": "Archive is created, can be listed and restored, and missing source produces a clear failure.",
      "pitfalls": "Do not place backup destination inside source. Never overwrite the only backup. Do not silently ignore failures.",
      "prerequisites": [
        "A disposable lab environment or account appropriate to the project",
        "Basic familiarity with the listed tools",
        "A README file to document commands, results and troubleshooting"
      ],
      "deliverable": "A GitHub-ready README with architecture, prerequisites, implementation steps, commands, screenshots, validation results and cleanup instructions."
    },
    {
      "title": "Linux user management automation",
      "level": "Beginner",
      "stack": "Bash · Linux users · groups",
      "overview": "Automate user and group administration safely in a disposable Ubuntu lab.",
      "steps": [
        "Validate username",
        "check required privileges",
        "check if user/group already exists",
        "create group if missing",
        "create user with home",
        "add user to group",
        "verify using id and getent",
        "add lock/unlock actions",
        "require explicit confirmation before deletion."
      ],
      "hints": "Use getent passwd USER and getent group GROUP. Test in a disposable VM. Prefer idempotent checks before changes.",
      "checks": "Repeated runs do not create duplicates; group membership is correct; destructive operations ask for confirmation.",
      "pitfalls": "Never test deletion on your primary machine. Do not store plaintext passwords in scripts.",
      "prerequisites": [
        "A disposable lab environment or account appropriate to the project",
        "Basic familiarity with the listed tools",
        "A README file to document commands, results and troubleshooting"
      ],
      "deliverable": "A GitHub-ready README with architecture, prerequisites, implementation steps, commands, screenshots, validation results and cleanup instructions."
    },
    {
      "title": "Disk usage monitoring script",
      "level": "Beginner",
      "stack": "Bash · df · awk · cron",
      "overview": "Monitor filesystem usage and log alerts when a configurable threshold is exceeded.",
      "steps": [
        "Use df -P",
        "skip header",
        "extract use percentage and mount point with awk",
        "remove percent sign",
        "compare numerically with threshold",
        "write timestamped alert",
        "test with sample output",
        "schedule using cron."
      ],
      "hints": "Use df -P to avoid wrapped output. Exclude pseudo filesystems when appropriate. Separate parsing from alert logic.",
      "checks": "Above-threshold usage creates a clear alert; below-threshold usage does not; script handles invalid input.",
      "pitfalls": "Do not automatically delete files based on usage. Avoid string comparison for numeric thresholds.",
      "prerequisites": [
        "A disposable lab environment or account appropriate to the project",
        "Basic familiarity with the listed tools",
        "A README file to document commands, results and troubleshooting"
      ],
      "deliverable": "A GitHub-ready README with architecture, prerequisites, implementation steps, commands, screenshots, validation results and cleanup instructions."
    },
    {
      "title": "Host a static website using Amazon S3",
      "level": "Beginner",
      "stack": "AWS · S3 · HTML",
      "overview": "Publish static files in S3 and understand public access versus a private bucket behind CloudFront.",
      "steps": [
        "Create a uniquely named bucket",
        "upload index and assets",
        "preserve folder paths",
        "keep Block Public Access enabled initially",
        "understand static website endpoint access requirements",
        "for production-style setup keep bucket private and use CloudFront Origin Access Control",
        "set default root object",
        "test paths and clean up."
      ],
      "hints": "CloudFront with a private S3 origin is generally a stronger design. Check browser network tab for 403 and 404 errors.",
      "checks": "Website loads, all assets resolve, access model is documented.",
      "pitfalls": "Do not make a bucket public just to fix access. Never upload secrets.",
      "prerequisites": [
        "A disposable lab environment or account appropriate to the project",
        "Basic familiarity with the listed tools",
        "A README file to document commands, results and troubleshooting"
      ],
      "deliverable": "A GitHub-ready README with architecture, prerequisites, implementation steps, commands, screenshots, validation results and cleanup instructions."
    },
    {
      "title": "GitHub repository workflow",
      "level": "Beginner",
      "stack": "Git · GitHub · README",
      "overview": "Create a portfolio repository and practise a clean branch and pull-request workflow.",
      "steps": [
        "Initialize repo",
        "add README and .gitignore",
        "commit with clear message",
        "create feature branch",
        "make changes",
        "push branch",
        "open pull request",
        "review diff",
        "merge",
        "tag a release",
        "add project screenshots and usage instructions."
      ],
      "hints": "Run git diff and git diff --staged. Keep .env, credentials and generated files out of Git.",
      "checks": "Repository has meaningful history, a pull request can be shown, and no secrets are committed.",
      "pitfalls": "Avoid vague commit messages and unsafe force pushes.",
      "prerequisites": [
        "A disposable lab environment or account appropriate to the project",
        "Basic familiarity with the listed tools",
        "A README file to document commands, results and troubleshooting"
      ],
      "deliverable": "A GitHub-ready README with architecture, prerequisites, implementation steps, commands, screenshots, validation results and cleanup instructions."
    },
    {
      "title": "Dockerize a static web application",
      "level": "Intermediate",
      "stack": "Docker · Nginx · Dockerfile",
      "overview": "Build a container image for a static site and run it locally with a published port.",
      "steps": [
        "Create Dockerfile from an official Nginx image",
        "copy website files into document root",
        "add .dockerignore",
        "build tagged image",
        "run detached container mapping 8080:80",
        "inspect logs",
        "rebuild after changing site",
        "stop and remove container."
      ],
      "hints": "Use docker build -t opsforge-site:1.0 . then docker run --rm -p 8080:80 opsforge-site:1.0.",
      "checks": "curl localhost:8080 returns the site; image rebuild succeeds; logs and status are inspectable.",
      "pitfalls": "Do not bake secrets into image layers. Use volumes for persistent data.",
      "prerequisites": [
        "A disposable lab environment or account appropriate to the project",
        "Basic familiarity with the listed tools",
        "A README file to document commands, results and troubleshooting"
      ],
      "deliverable": "A GitHub-ready README with architecture, prerequisites, implementation steps, commands, screenshots, validation results and cleanup instructions."
    },
    {
      "title": "Jenkins CI pipeline",
      "level": "Intermediate",
      "stack": "Jenkins · Git · CI/CD",
      "overview": "Build a pipeline that checks out code, validates it and archives an artifact.",
      "steps": [
        "Create pipeline job",
        "add Jenkinsfile",
        "define checkout, test and package stages",
        "run validation command",
        "archive output",
        "intentionally fail a test",
        "store credentials in Jenkins Credentials",
        "connect webhook",
        "inspect console logs."
      ],
      "hints": "Build a small working pipeline first, then add stages. Use post blocks for cleanup or notifications.",
      "checks": "Commit triggers a build; failing test fails pipeline; successful run archives artifact.",
      "pitfalls": "Never print secrets. Do not run untrusted code on privileged agents.",
      "prerequisites": [
        "A disposable lab environment or account appropriate to the project",
        "Basic familiarity with the listed tools",
        "A README file to document commands, results and troubleshooting"
      ],
      "deliverable": "A GitHub-ready README with architecture, prerequisites, implementation steps, commands, screenshots, validation results and cleanup instructions."
    },
    {
      "title": "Docker Compose multi-container app",
      "level": "Intermediate",
      "stack": "Docker · Compose · Networking",
      "overview": "Run an application and database together with a network and persistent storage.",
      "steps": [
        "Write compose.yaml",
        "define app and database services",
        "create named volume",
        "keep credentials in an ignored env file",
        "add health checks",
        "start stack",
        "inspect logs",
        "test service-name DNS",
        "restart stack",
        "verify data persistence",
        "stop carefully."
      ],
      "hints": "depends_on alone does not guarantee application readiness. Add health checks and retry logic.",
      "checks": "Both services become healthy, app reaches DB by service name, data persists after recreation.",
      "pitfalls": "Do not commit .env. Understand docker compose down versus down -v.",
      "prerequisites": [
        "A disposable lab environment or account appropriate to the project",
        "Basic familiarity with the listed tools",
        "A README file to document commands, results and troubleshooting"
      ],
      "deliverable": "A GitHub-ready README with architecture, prerequisites, implementation steps, commands, screenshots, validation results and cleanup instructions."
    },
    {
      "title": "Configure Ubuntu with Ansible",
      "level": "Intermediate",
      "stack": "Ansible · YAML · Ubuntu",
      "overview": "Configure one or more Ubuntu hosts consistently using an inventory and playbook.",
      "steps": [
        "Create inventory",
        "test with ansible ping",
        "write playbook using become",
        "install nginx with apt module",
        "deploy config",
        "notify handler",
        "run syntax-check",
        "run check and diff",
        "apply",
        "verify service",
        "rerun to confirm idempotency."
      ],
      "hints": "Use ansible.builtin.apt with state present and update_cache. Use handlers for service reloads.",
      "checks": "Syntax check passes; Nginx is active; second run has no unnecessary changes.",
      "pitfalls": "Check inventory target scope. Do not store passwords in plaintext.",
      "prerequisites": [
        "A disposable lab environment or account appropriate to the project",
        "Basic familiarity with the listed tools",
        "A README file to document commands, results and troubleshooting"
      ],
      "deliverable": "A GitHub-ready README with architecture, prerequisites, implementation steps, commands, screenshots, validation results and cleanup instructions."
    },
    {
      "title": "Provision AWS networking with Terraform",
      "level": "Advanced",
      "stack": "Terraform · AWS · VPC",
      "overview": "Provision a small VPC foundation using reusable Terraform configuration and reviewed plans.",
      "steps": [
        "Pin provider",
        "define region and CIDR variables",
        "create VPC",
        "create public/private subnets",
        "attach Internet Gateway",
        "configure route table and associations",
        "run fmt/init/validate",
        "review plan",
        "apply",
        "inspect outputs",
        "destroy lab resources safely."
      ],
      "hints": "Start with VPC and one subnet, then add routes. Never commit state. Use remote backend and locking for team use.",
      "checks": "Plan matches intended resources; AWS resources match code; outputs show IDs; destroy removes lab resources.",
      "pitfalls": "Never apply unreviewed plans or commit credentials/state.",
      "prerequisites": [
        "A disposable lab environment or account appropriate to the project",
        "Basic familiarity with the listed tools",
        "A README file to document commands, results and troubleshooting"
      ],
      "deliverable": "A GitHub-ready README with architecture, prerequisites, implementation steps, commands, screenshots, validation results and cleanup instructions."
    },
    {
      "title": "Prometheus and Grafana monitoring",
      "level": "Advanced",
      "stack": "Prometheus · Grafana · Node Exporter",
      "overview": "Collect host metrics, build dashboards and define actionable alerts.",
      "steps": [
        "Run Node Exporter",
        "configure Prometheus scrape target",
        "verify target UP",
        "add Prometheus as Grafana data source",
        "create CPU/memory/disk panels",
        "use PromQL rate for counters",
        "define alert with pending period",
        "write response runbook."
      ],
      "hints": "Use a starter dashboard but explain each panel and unit. Every alert should have an owner and action.",
      "checks": "Target is UP, panels show data, alert rule has threshold and response runbook.",
      "pitfalls": "Do not expose monitoring interfaces publicly without access control. Avoid high-cardinality labels.",
      "prerequisites": [
        "A disposable lab environment or account appropriate to the project",
        "Basic familiarity with the listed tools",
        "A README file to document commands, results and troubleshooting"
      ],
      "deliverable": "A GitHub-ready README with architecture, prerequisites, implementation steps, commands, screenshots, validation results and cleanup instructions."
    },
    {
      "title": "Kubernetes application deployment",
      "level": "Advanced",
      "stack": "Kubernetes · kubectl · YAML",
      "overview": "Deploy an app with Deployment and Service, add probes and practise rollback.",
      "steps": [
        "Create namespace",
        "write Deployment with labels and replicas",
        "add resource requests and probes",
        "apply",
        "inspect pods and events",
        "create Service with matching selector",
        "test using port-forward",
        "update image",
        "watch rollout",
        "simulate invalid image and roll back."
      ],
      "hints": "Use kubectl describe pod and events for Pending or ImagePullBackOff. Service selectors must match Pod labels.",
      "checks": "Desired replicas become Ready, service routes correctly and rollout rollback works.",
      "pitfalls": "Avoid latest tags. Do not put credentials in public plain manifests.",
      "prerequisites": [
        "A disposable lab environment or account appropriate to the project",
        "Basic familiarity with the listed tools",
        "A README file to document commands, results and troubleshooting"
      ],
      "deliverable": "A GitHub-ready README with architecture, prerequisites, implementation steps, commands, screenshots, validation results and cleanup instructions."
    },
    {
      "title": "End-to-end DevOps delivery workflow",
      "level": "Advanced",
      "stack": "GitHub · CI · Docker · AWS · Monitoring",
      "overview": "Connect source control, automated testing, image packaging, deployment and monitoring into a documented workflow.",
      "steps": [
        "Create repo and PR workflow",
        "add lint and tests",
        "build versioned image",
        "scan dependencies and image",
        "publish to registry with managed credentials",
        "deploy to lab",
        "run smoke test",
        "collect metrics",
        "add alert",
        "document rollback, access control and cleanup."
      ],
      "hints": "Build the smallest path first: commit → test → image → deploy → smoke test. Add security and observability gates after it works.",
      "checks": "Commit maps to build and image; failed test blocks deployment; deployed endpoint passes smoke test and rollback is documented.",
      "pitfalls": "Do not put credentials in repo. Do not claim production readiness without access control, backup, rollback and monitoring.",
      "prerequisites": [
        "A disposable lab environment or account appropriate to the project",
        "Basic familiarity with the listed tools",
        "A README file to document commands, results and troubleshooting"
      ],
      "deliverable": "A GitHub-ready README with architecture, prerequisites, implementation steps, commands, screenshots, validation results and cleanup instructions."
    },
    {
      "title": "Static website with S3, CloudFront and Route 53",
      "level": "Intermediate",
      "stack": "AWS S3 · CloudFront · Route 53 · ACM",
      "overview": "Publish a static site through a private S3 origin and a CDN-backed HTTPS endpoint with DNS routing.",
      "prerequisites": [
        "AWS account with budget alert",
        "Static HTML/CSS/JS site",
        "Basic S3 and DNS understanding"
      ],
      "steps": [
        "Create an S3 bucket and upload site assets.",
        "Keep the bucket private and configure CloudFront origin access.",
        "Request or validate a TLS certificate in the required Region for CloudFront.",
        "Create a CloudFront distribution and configure default root object and caching.",
        "Create Route 53 DNS records for the chosen domain.",
        "Test HTTPS, cache behaviour and access restrictions."
      ],
      "hints": "CloudFront certificate requirements and DNS validation must be checked carefully. Avoid making the S3 bucket public merely to make the website work.",
      "checks": "The domain resolves to CloudFront, HTTPS works, the site loads and direct public bucket access is blocked.",
      "pitfalls": "Incorrect certificate Region, wrong origin access configuration, stale cache and DNS records pointing to the wrong target.",
      "deliverable": "Architecture diagram, sanitized configuration notes, screenshots of HTTPS response and a cleanup checklist."
    },
    {
      "title": "Container application on Amazon ECS with ECR",
      "level": "Advanced",
      "stack": "Docker · Amazon ECR · ECS Fargate · ALB · CloudWatch",
      "overview": "Build and publish a container image, run it as an ECS service and expose it through an Application Load Balancer.",
      "prerequisites": [
        "Working Docker application",
        "AWS IAM and networking basics",
        "Budget alert and permission to create lab resources"
      ],
      "steps": [
        "Build and test the container locally.",
        "Create an ECR repository and authenticate Docker.",
        "Tag and push a versioned image to ECR.",
        "Create an ECS cluster and task definition.",
        "Configure task execution and application roles with least privilege.",
        "Create a Fargate service and target group behind an ALB.",
        "Send logs to CloudWatch and test health checks.",
        "Scale the service and clean up all resources."
      ],
      "hints": "Separate task execution role from application task role. Use a health-check endpoint and ensure the task security group allows traffic only from the load balancer.",
      "checks": "The image is in ECR, ECS tasks are healthy, ALB target is healthy and CloudWatch receives logs.",
      "pitfalls": "Incorrect container port, missing execution-role permissions, private subnet egress problems and target-group health-check mismatch.",
      "deliverable": "Dockerfile, task-definition excerpt without secrets, architecture diagram and deployment evidence."
    },
    {
      "title": "Serverless image processing with S3 and Lambda",
      "level": "Advanced",
      "stack": "S3 · Lambda · IAM · CloudWatch · DynamoDB/RDS",
      "overview": "Build an event-driven workflow that reacts to an image upload, processes metadata or a thumbnail and records processing status.",
      "prerequisites": [
        "Basic AWS IAM and S3",
        "Basic programming knowledge",
        "Understanding of event triggers"
      ],
      "steps": [
        "Create separate input and output S3 prefixes or buckets.",
        "Create a Lambda function for the processing task.",
        "Assign a least-privilege execution role.",
        "Configure an S3 event notification or EventBridge trigger.",
        "Make processing idempotent and handle retries safely.",
        "Record status in DynamoDB or a relational database if required.",
        "Monitor invocations, errors and duration in CloudWatch.",
        "Test duplicate events and failure behaviour."
      ],
      "hints": "Avoid recursive triggers by ensuring output writes do not invoke the same input trigger. Use structured logs and a clear failure strategy.",
      "checks": "Uploading a test image triggers processing, the expected output is created and failures are observable.",
      "pitfalls": "Recursive event loops, oversized payload assumptions, missing IAM permissions and non-idempotent processing.",
      "deliverable": "Flow diagram, function source, IAM policy review and test evidence."
    },
    {
      "title": "Three-tier AWS infrastructure with Terraform",
      "level": "Advanced",
      "stack": "Terraform · AWS VPC · ALB · EC2 · RDS · IAM",
      "overview": "Provision a segmented three-tier architecture with public entry, private application and isolated database layers using Infrastructure as Code.",
      "prerequisites": [
        "Terraform CLI",
        "AWS CLI configured with a least-privilege lab identity",
        "Understanding of VPC, subnets and security groups"
      ],
      "steps": [
        "Define variables and provider configuration.",
        "Create a VPC with public and private subnet tiers across multiple AZs.",
        "Add internet gateway, route tables and controlled outbound access.",
        "Create an ALB in public subnets and application compute in private subnets.",
        "Create a private database tier with restricted security-group ingress.",
        "Use outputs for selected non-sensitive values and protect state.",
        "Run fmt, validate and review the plan before applying.",
        "Test the application path and destroy lab resources after verification."
      ],
      "hints": "Use modules and remote state only after understanding the basics. Never commit state or credentials. Review every resource cost before applying.",
      "checks": "Terraform plan is understood, resources are created in intended subnets and the application can reach the database without public DB exposure.",
      "pitfalls": "Overly broad CIDRs, public database exposure, missing NAT/equivalent egress, state leakage and forgetting to destroy resources.",
      "deliverable": "Terraform source, architecture diagram, plan summary and teardown evidence."
    },
    {
      "title": "Monitoring alert for CPU above 80%",
      "level": "Intermediate",
      "stack": "AWS CloudWatch · EC2 · SNS · Email",
      "overview": "Create an operational alarm that notifies an email subscriber when an EC2 CPU metric exceeds a defined threshold.",
      "prerequisites": [
        "EC2 lab instance",
        "CloudWatch basics",
        "Email access for SNS confirmation"
      ],
      "steps": [
        "Confirm the EC2 instance publishes CPUUtilization metrics.",
        "Create an SNS topic and subscribe an email address.",
        "Confirm the subscription from the email.",
        "Create a CloudWatch alarm with a threshold above 80% for a defined evaluation period.",
        "Connect the alarm state to the SNS topic.",
        "Generate safe test load in a disposable instance if appropriate.",
        "Verify alarm state transitions and notification delivery.",
        "Remove test load and clean up lab resources."
      ],
      "hints": "Choose period, statistic and evaluation periods intentionally. CPU utilization is not the only indicator of application health.",
      "checks": "The alarm enters ALARM state when the threshold condition is met and a notification is delivered.",
      "pitfalls": "Unconfirmed SNS subscription, wrong instance dimension, overly short evaluation periods and leaving test resources running.",
      "deliverable": "Alarm configuration summary, notification proof and a short explanation of threshold choice."
    }
  ]
};
