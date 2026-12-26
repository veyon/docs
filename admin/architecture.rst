.. index:: Architecture

.. _Architecture:

Architecture
============

This chapter describes how the Veyon components work together on a computer and in the network, and which security mechanisms protect them. It is the background for :ref:`Installation` (firewall, ports), :ref:`Security` and :ref:`Troubleshooting`. The concepts of connection security, certificates and the certificate authority are explained in chapter :ref:`Security`.


.. index:: Processes, Privileges

.. _ArchitectureProcesses:

Processes on a computer
-----------------------

Every computer running Veyon, the teacher computer included, runs the Veyon Service. The service starts one Veyon Server per user session, and the server starts helper processes (*workers*) for individual features:

.. image:: images/processes.png
   :alt: Diagram: Veyon Service (privileged) starts one Veyon Server per user session through local IPC; the server talks to the internal VNC server, the Wayland capture helper and two kinds of workers; Veyon Master connects to the server on TCP port 11100; Veyon Configurator and Veyon CLI write the configuration and the secret store; the service queries the directory with a read-only account
   :scale: 60 %
   :align: center

.. list-table::
  :widths: 20 25 55
  :header-rows: 1

  * - Program
    - Runs as
    - Tasks
  * - Veyon Service
    - root (Linux), SYSTEM (Windows)
    - Starts and supervises the Veyon Server of every user session. Holds the secret store (host key, directory password, on the CA host the CA key), runs the directory and user group backends for all other Veyon programs (*directory broker*), checks logon credentials, creates the self-signed host certificate and requests and renews the CA-issued one (*enrollment client*). On the CA host it also runs the enrollment server.
  * - Veyon Server
    - root in X11 sessions on Linux, the session user in Wayland sessions on Linux, SYSTEM on Windows (in the user session)
    - Accepts the connections of Veyon Master on port 11100, encrypts them with TLS, authenticates the accessing user, applies access control and executes features. It keeps the host key in memory only.
  * - Workers
    - Managed workers: the same identity as the server. Session workers: the logged on user
    - Managed workers provide the demo server and demo client, the screen lock, power control and the desktop access dialog. Session workers provide text messages, file transfer, starting programs and websites and the user identification.
  * - Internal VNC server
    - inside the server (X11, Windows) or in the capture helper (Wayland)
    - Captures the screen and injects input. It listens on the loopback interface only (port 11200) or, on Wayland, on a local socket.
  * - Capture helper (``veyon-capture-helper``)
    - the session user (Linux Wayland only)
    - Talks to the XDG desktop portal and PipeWire for screen capture and input on Wayland. It holds no Veyon secrets, see :ref:`PlatformLinux`.
  * - Veyon Master
    - the teacher (unprivileged)
    - Connects to the Veyon Server of every displayed computer and to the Veyon Server of its own computer (directory access, demo window).
  * - Veyon Configurator, Veyon CLI
    - administrator (Veyon Configurator elevates itself)
    - Change the configuration and the secret store; on the CA host they manage the certificate authority.

.. index:: Multi-session mode, Terminal server

On terminal servers and other computers in :ref:`multi session mode <RefMultiSessionMode>` there is one Veyon Service per computer and one Veyon Server per session. Every session server listens on its own ports (base port plus session offset) and has its own local IPC endpoint, worker endpoints and connection limits. All sessions of a computer share one host key and one host certificate: the certificate identifies the computer, the port selects the session.

.. _ArchitectureIpc:

.. index:: IPC, Local communication

Local communication
+++++++++++++++++++

Since Veyon 4.12 the Veyon Service and the Veyon Server of a session talk through an authenticated and encrypted local channel instead of a network port:

* **Linux:** a Unix socket in :file:`/run/veyon` (directory owned by root, mode ``0711``; socket mode ``0600``). The service checks the user and process ID of the connecting process.
* **Windows:** a named pipe that only SYSTEM and administrators can open and that refuses remote clients. The service checks the process and session ID of the connecting process.

The service passes a random secret to the server on its standard input when it starts it; both sides prove possession of the secret and then encrypt every message. The same mechanism connects the server with its workers, so the former feature manager port 11300 is no longer used. Secrets such as the host key or stored logon credentials are only passed through these channels, never through the command line, environment variables or files readable by users.

.. index:: Process hardening, ptrace

On Linux the Veyon Server and the workers prevent other processes of the same user from reading their memory (no core dumps, no debugger attachment). This matters on Wayland, where the server runs as the logged on user. See :ref:`PlatformLinux` for the related system setting ``kernel.yama.ptrace_scope``.


.. index:: Directory broker, Directory access

.. _ArchitectureDirectoryBroker:

Directory access
++++++++++++++++

Directory backends that need credentials, such as :ref:`LDAP` or the :ref:`Entra ID connector <EntraIdConnector>`, run only in the Veyon Service, which reads the credentials from the secret store. All other Veyon programs query locations, computers, users and groups through the service:

* The Veyon Server of a session asks its service through the local channel, e.g. for access control rules.
* Veyon Configurator and Veyon CLI with administrator privileges read the credentials from the secret store and query the directory themselves.
* Veyon Master and Veyon CLI without administrator privileges send their queries over a normal authenticated Veyon connection to the Veyon Server of their own computer, which forwards them to the service only after authentication and :ref:`access control <ConfAccessControl>` have succeeded.

Therefore the directory credentials never reach Veyon Master or the user session, and **Veyon Master needs access to the Veyon Server of its own computer**: the teacher computer runs the Veyon Service, and the access control rules must allow teachers to access their own computer (see :ref:`AccessControlRules`). If this connection fails, Veyon Master shows a warning with the reason and the directory and the demo are not available.

The behavior is set with :ref:`RefDirectoryAccess` on the configuration page :guilabel:`General`. Directory backends without credentials (*Builtin*, local system user groups) are always used directly. If the directory can't be reached, access control fails closed: connections whose rules need the directory are denied.


.. index:: Network, Ports, Firewall

.. _ArchitectureNetwork:

Network connections
-------------------

From a network perspective the following connections are involved:

.. image:: images/network-architecture.png
   :alt: Diagram of the network connections: Veyon Master connects to the Veyon Server of every student computer on TCP port 11100 with TLS and to the Veyon Server of its own computer over loopback; the Veyon Service of every computer requests its certificate from the enrollment server on the CA host on port 11010 and queries LDAP on port 389 or 636; demo clients connect to the demo server on port 11400 with TLS; Wake-on-LAN uses UDP broadcasts to port 9
   :scale: 60 %
   :align: center

.. _ArchitecturePorts:

.. list-table:: Network ports used by Veyon
  :widths: 22 22 56
  :header-rows: 1

  * - Port
    - Direction
    - Usage
  * - 11100/TCP (+ session offset)
    - incoming on every computer
    - Veyon Server. Veyon Master connects here to monitor and control the computer. TLS and unencrypted connections share this port: the server detects whether a client starts with TLS. Configurable via :ref:`RefVeyonServerPort`.
  * - 11400/TCP (+ session offset)
    - incoming on every computer whose screen is shown in a demo
    - Demo server, usually on the teacher computer, on a student computer for :guilabel:`Share selected user's screen in fullscreen mode` / :guilabel:`Share selected user's screen in a window`. The demo clients on the other computers connect here.
  * - 11010/TCP
    - incoming on the CA host only
    - Enrollment server: the Veyon Service of every computer requests and renews its certificate here (HTTPS, TLS 1.3). Configurable via ``TLS/Enrollment/Port``.
  * - 11200/TCP (+ session offset)
    - loopback only
    - Internal VNC server (X11, Windows). Never reachable from the network.
  * - 389/TCP, 636/TCP
    - outgoing from every Veyon Service
    - LDAP or LDAPS server, when an LDAP backend is used.
  * - 9/UDP
    - outgoing broadcast from Veyon Master
    - Wake-on-LAN magic packets.
  * - 11080/TCP
    - incoming, optional
    - :ref:`WebAPI <WebAPI>` server, only if enabled.

The former feature manager port 11300 is no longer used.

.. index:: Windows firewall

Firewall
++++++++

On Windows Veyon adds application-based exceptions for the Veyon Server and the Veyon Worker to the Windows firewall (:ref:`Enable firewall exception <RefNetworkMisc>`), and on the CA host one for the Veyon Service (enrollment server) when the certificate authority is set up. On Linux, open the following ports in the host firewall:

* 11100/TCP and 11400/TCP on every computer (plus one port per session on multi-session hosts),
* 11010/TCP on the CA host only.

Veyon Master needs no incoming ports apart from those of its own Veyon Server.


.. index:: Security architecture, Trust boundaries

.. _ArchitectureSecurity:

Security architecture
---------------------

Layers of a Veyon connection
++++++++++++++++++++++++++++

A connection from Veyon Master to a computer passes four layers in this order:

1. **Transport (TLS):** the connection is encrypted with TLS 1.3. Veyon Master verifies the identity of the computer with a pinned key or a certificate of the configured certificate authority. Without a pin or CA it is encrypted, but the identity remains unverified. See :ref:`SecurityConnectionStates`.
2. **Authentication:** the accessing user proves the permission to access computers, either with a key file or with username and password (see :ref:`ConfAuthenticationMethods`). With TLS, key file authentication is bound to the certificate of the computer, so a signature can't be relayed to another computer. Passwords are only sent to computers with verified identity once connection security is set up (see :ref:`SecurityCredentialRule`).
3. **Access control:** the Veyon Server decides whether the authenticated user may access this computer (see :ref:`AccessControlRules`).
4. **Features:** only now screen content, input and feature commands are exchanged.

Before authentication a server accepts only a limited number of connections per source address and in total, and each one only for a few seconds. Addresses that fail authentication repeatedly have to wait longer (see :ref:`TroubleshootingConnectionLimit`).

.. index:: Trust boundaries

Trust boundaries
++++++++++++++++

.. list-table::
  :widths: 25 75
  :header-rows: 1

  * - Boundary
    - Protection
  * - Network
    - TLS for all Veyon connections (11100, 11400, 11010); host identity through pins or a certificate authority; connection limits before authentication.
  * - Service and server
    - Authenticated, encrypted local channel; endpoint only accessible for root/SYSTEM or the session user; peer process checked.
  * - Server and logged on user
    - The server runs as root/SYSTEM except on Wayland; its memory is protected against other processes of the user. Workers that run as the user only receive the data of their feature.
  * - Privileged storage
    - Secret store, system configuration and certificate files can only be written by administrators; the secret store can only be read by administrators and the Veyon Service. See :ref:`SecuritySecretStore`.
  * - CA host
    - The CA key never leaves the CA host (except in the encrypted backup). The capability to sign certificates is only built into the Veyon Service, Veyon Configurator and Veyon CLI.
  * - Configuration distribution
    - Trust anchors, modes, pins and revoked certificates are part of the configuration. Whoever distributes the configuration (administrator, GPO, configuration management) defines whom Veyon Master trusts.
  * - Directory
    - Directory credentials are only used by the Veyon Service; everything else queries through the directory broker after access control.

.. index:: Secrets, Keys

.. _ArchitectureSecrets:

Keys and secrets
++++++++++++++++

.. list-table::
  :widths: 28 32 40
  :header-rows: 1

  * - Item
    - Location
    - Remarks
  * - Host key
    - secret store of every computer (``tls/hostKey``)
    - Created on the computer, never transmitted. Renewed with every certificate.
  * - Host certificate
    - :file:`/var/lib/veyon/tls/host-cert.pem` (Linux), :file:`%ProgramData%\\Veyon\\tls\\host-cert.pem` (Windows)
    - Public. Self-signed or issued by the CA.
  * - Enrollment state
    - :file:`enrollment.json` next to the host certificate
    - Public, no secrets. Progress of the enrollment, last result, installed certificate.
  * - CA key and certificate, token key, issue log, requests
    - secret store of the CA host (``pki/…``)
    - Only on the CA host. The presence of the CA key makes a computer the CA host.
  * - Enrollment token
    - trust bundle; secret store (``tls/enrollmentToken``)
    - Valid only while the enrollment window is open.
  * - Trust anchors, pins, revoked serials
    - configuration (``TLS/CaCertificate``, ``TLS/PinnedFingerprints``, ``TLS/RevokedSerials``)
    - Public, but integrity matters: distributed with the configuration.
  * - Directory and VNC passwords
    - secret store (``ldap/bindPassword``, ``vncserver-external/password``, add-ons such as ``entra/…``)
    - The configuration only contains a reference (``secret:…``).
  * - Authentication keys
    - key files (:ref:`RefKeyFileDirectories`)
    - The private key on the teacher computers only, protected by file permissions.
  * - Logon credentials
    - memory of Veyon Master, Veyon Server and Veyon Service
    - Never stored on disk.

The configuration itself contains no secret values in Veyon 4.12. A configuration export can include the secrets only in encrypted form, see :ref:`ConfImportExport`.
