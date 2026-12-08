# Dzedo VPN
**A Windows desktop prototype for managing a WireGuard VPN tunnel.**

Dzedo VPN is an open-source C# Windows application with a modern dark Liquid Glass-inspired interface. It allows users to import a WireGuard configuration, connect, disconnect, and view basic connection information.

## Features

- Modern dark desktop interface
- Import WireGuard `.conf` profiles
- Connect and disconnect controls
- Windows service status monitoring
- Public IP address check
- Windows UAC administrator permission
- Web: https://dzedo-vpn.mipol20414.workers.dev/

## Requirements

- Windows 10 or Windows 11
- Official [WireGuard for Windows](https://www.wireguard.com/install/)
- A valid WireGuard configuration file
- Administrator permission to approve the Windows UAC prompt

## Build

Run `BUILD_EXE.bat` on Windows. If compilation succeeds, `DzedoVPN.exe` will be generated.

You can also use the **Actions** tab and run the **Build Windows EXE** workflow.

## How to use

1. Install WireGuard for Windows.
2. Obtain a valid WireGuard configuration from a VPN provider or your own server.
3. Start Dzedo VPN and approve the UAC prompt.
4. Import your `.conf` profile.
5. Click **Connect**.

## Important

Dzedo VPN is a VPN client/controller, not a VPN provider or server. It does not include VPN servers or free VPN access.

This is an early prototype and is not production-ready. It has not undergone an independent security audit and does not currently provide a kill switch or DNS/IPv6 leak protection.

**Never upload your WireGuard `.conf` file or private keys to GitHub.**

## License

MIT License. See [LICENSE](LICENSE).
