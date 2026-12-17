.. _Installation:

Installation
============

Hardware and software requirements
----------------------------------

.. index:: Minimum requirements, Operating system

Veyon is designed to run on standard computers running Windows or Linux. The minimum requirements for the hardware depend on the usage scenario and size of the environment in which Veyon is deployed. While there are no special requirements for client computers all master computers should be equipped with enough RAM and CPU cores to monitor the desired number of client computers.

* At least 2 GB RAM - Veyon Master requires 20-30 MB per client computer, depending on the client's screen resolution
* Multi-core system (2-4 CPU cores) highly recommended

.. index:: Wifi

All computers must be connected through a TCP-/IP-compatible network. Both wired and wireless network connections work. For using Veyon with more than 10 computers a Gigabit network is recommended, otherwise the performance of the demo mode feature (see user manual) may not be satisfactory. The same applies to wireless networks (*Wifi*) where at least the IEEE 802.11n standard should be used.

From a software point of view, an up-to-date operating system supported by the manufacturer or the community must be used. The following operating systems are supported:

* Windows 10 or 11 (32/64 Bit)
* Linux with at least version 5.15 of Qt and OpenSSL 1.1.1 or newer
    * Debian 12 or newer
    * Ubuntu 22.04 or newer
    * openSUSE Leap 16.0 or newer, openSUSE Tumbleweed
    * Fedora 44 or newer
    * RHEL 8 or newer (and compatible distributions)

The mixed operation of Veyon on Windows and Linux computers works without any restrictions.

.. note:: Veyon 4.12 no longer supports Debian 11. Computers that can't be upgraded stay on Veyon 4.11 and can't be accessed by Veyon Master 4.12 with its default settings, see :ref:`UpgradeTo412`.

.. index:: OpenSSL, TLS libraries

Veyon encrypts its connections with TLS through the OpenSSL backend of Qt. The Windows packages contain the required libraries; on Linux the OpenSSL libraries of the distribution are used. If they are missing, Veyon Master reports at start that it can't connect to any computer.

.. index:: Firewall, Network ports

Network requirements
--------------------

Veyon Master connects to every computer on TCP port 11100, demo clients connect to TCP port 11400 of the computer whose screen is shown. On Windows the installer configures the Windows firewall accordingly. On Linux open these ports in the host firewall of all computers. All ports and connections are listed in section :ref:`ArchitectureNetwork`.

If you use a certificate authority (see :ref:`Security`), one computer – the CA host – additionally accepts connections on TCP port 11010 from all computers. Plan this computer before the rollout (:ref:`SecurityCaHost`): it needs a fully qualified DNS name that all computers resolve, must be reachable from all computers and must be protected against access by students.

Preparing the installation
--------------------------

First of all download the installation files for your platform from the `Veyon download page <https://veyon.io/download/>`_. For Windows computers it is recommended to use the 64-bit version (`win64`). For 32-bit installations the 32-bit version (`win32`) has to be used.

Installation on a Windows computer
----------------------------------

Run the installer file with administrative privileges and follow the displayed instructions. On computers that do not require the Veyon Master application (e.g. student computers) you can deselect the component *Veyon Master* in the *Choose Components* dialog.

After the installation is finished the *Veyon Configurator* is started by default. This program allows setting up and customize your Veyon installation. In the next chapter :ref:`Configuration` the usage is described in detail.

After the installation the Veyon Service creates a key and a self-signed certificate for the computer, so that all connections are encrypted from the beginning. To verify the computers, set up connection security as described in chapter :ref:`Security`.

Installation on a Linux computer
--------------------------------

.. index:: Linux

The installation of Veyon on Linux differs depending on the distribution used. If Veyon is available in the package archive of your distribution you can install the program through the appropriate software management application. Alternatively up-to-date binary packages for most major distributions are available at the `Veyon download page <https://veyon.io/download/>`_. In all other cases it's always possible to build and install a current version of Veyon from source. For further information please visit the `Github page of Veyon <https://github.com/veyon/veyon/>`_.

The Linux packages install the file :file:`/usr/lib/sysctl.d/11-veyon-ptrace.conf`, which sets ``kernel.yama.ptrace_scope`` to ``1``. This is required for the host key in Wayland sessions, see :ref:`PlatformWayland`.

Linux packages have no installer parameters. Use :ref:`Veyon CLI <CommandLineInterface>` with your configuration management to import the configuration (``veyon-cli config import``) and the trust bundle (``veyon-cli tls bundle import --yes``).


.. index:: Automated installation, Unattended installation, Silent installation, Uninstallation, Uninstalling
.. _AutoInstall:

Automated/silent installation
-----------------------------

Basics
++++++

.. index:. Windows installer

The Veyon Windows installer provided by the community can be executed in *silent* mode, meaning that there is no user interaction and the installation is performed automatically. This is especially useful for automated deployments in larger environments. This way Veyon can be easily integrated with all common software distribution solutions and mechanisms.

By running the installer with the command line parameter ``/S``, all operations are performed without further questions and dialogs. The same applies to the uninstaller.

The following command line parameters are supported:

.. list-table::
  :widths: auto
  :header-rows: 1

  * - Parameter
    - Description
  * - ``/S``
    - Run the installer or uninstaller in *silent* mode
  * - ``/D=<DIRECTORY>``
    - Install to the specified directory (must be the last argument)
  * - ``/ApplyConfig=<FILE>``
    - Import and apply the specified configuration file after the installation (absolute path, see below)
  * - ``/TrustBundle=<FILE>``
    - Import the specified trust bundle of the certificate authority after the installation (since Veyon 4.12, see :ref:`SecurityTrustBundle`). It is imported after ``/ApplyConfig``, so the connection modes of the bundle take precedence, and before the Veyon Service starts, which then requests the certificate of the computer automatically. Every installation run with this parameter imports the bundle again; see below.
  * - ``/NoMaster``
    - Do not install the Veyon Master component
  * - ``/NoInterception``
    - Do not install the Interception driver
  * - ``/NoStartMenuFolder``
    - Do not create a start menu folder
  * - ``/ClearConfig``
    - Uninstaller only: delete all Veyon-related settings

.. index:: Exit code, Error level

Starting with Veyon 4.11.6 the installer returns the following exit codes, which can be evaluated by software distribution tools:

.. list-table::
  :widths: auto
  :header-rows: 1

  * - Exit code
    - Meaning
  * - ``0``
    - Installation successful
  * - ``1``
    - The configuration file specified with ``/ApplyConfig`` could not be imported; since Veyon 4.12 also if the trust bundle specified with ``/TrustBundle`` could not be imported, one of these parameters is given without ``=<FILE>``, with an empty value or quoted as a whole, or Veyon CLI could not be started
  * - ``740``
    - The installer has not been run with administrative privileges

In *silent* mode error messages no longer block the installation, since starting with Veyon 4.11.6 they are confirmed automatically. In interactive mode the installer shows a message box for these errors. The installer doesn't write a log file, so evaluate the exit code. Even with exit code ``1`` the installation is completed and the Veyon Service is started.

The file names given with ``/ApplyConfig`` and ``/TrustBundle`` must follow these rules:

* Specify an **absolute path**. Veyon CLI is called with a directory below the installation directory as working directory, so relative paths fail. Use the ``%cd%`` variable as in the examples below or write the full path.
* **Quote the value** if it contains a ``/`` character, e.g. ``/TrustBundle="//server/share/veyon-trust-bundle.json"``. Otherwise the installer cuts the value at the next ``/`` because it takes it for the next parameter. Quote only the value, never the whole parameter: ``"/TrustBundle=…"`` is an error (exit code ``1``). Paths with backslashes (``\\server\share\…``) need no quotes.

Examples
++++++++

Install Veyon in *silent* mode:

.. code-block:: none

    veyon-x.y.z-win64-setup.exe /S

Uninstall Veyon in *silent* mode:

.. code-block:: none

    C:\Program Files\Veyon\uninstall.exe /S

.. index:: Installation directory

Specify an installation directory for an automated installation:

.. code-block:: none

    veyon-x.y.z-win64-setup.exe /S /D=C:\Veyon

.. note:: Because of a shortcoming of the installer software (NSIS) the option ``/D=...`` always has to be the last argument.

.. _InstallationConfigurationImport:

Import and apply a given Veyon configuration automatically after the installation:

.. code-block:: none

    veyon-x.y.z-win64-setup.exe /S /ApplyConfig=%cd%\MyConfig.json

.. important:: Specify an absolute path for the configuration file (see the rules above).

Automated installation without the Veyon Master component:

.. code-block:: none

    veyon-x.y.z-win64-setup.exe /S /NoMaster

Automated installation without creating a start menu folder:

.. code-block:: none

    veyon-x.y.z-win64-setup.exe /S /NoStartMenuFolder

Automated installation with a configuration file and the trust bundle of the certificate authority:

.. code-block:: none

    veyon-x.y.z-win64-setup.exe /S /ApplyConfig=%cd%\MyConfig.json /TrustBundle=%cd%\veyon-trust-bundle.json

The trust bundle sets the CA certificate and the enrollment address; the Veyon Service then requests the certificate of the computer automatically.

.. note:: Pass ``/TrustBundle`` only for the first installation or when the computer is deliberately to trust a new or restored CA. Every installation run with this parameter imports the bundle again and replaces the CA certificate, the enrollment token and, if contained, the connection modes with the contents of the bundle, which may be outdated by then. Deployment scripts for upgrades should therefore omit it.

Additionally import the encrypted secrets of the configuration file (e.g. the LDAP bind password). The configuration file has been exported with ``veyon-cli config export <FILE> --include-secrets``; the passphrase is read from the first line of the passphrase file:

.. code-block:: none

    veyon-x.y.z-win64-setup.exe /S /ApplyConfig=%cd%\MyConfig.json /TrustBundle=%cd%\veyon-trust-bundle.json
    "C:\Program Files\Veyon\veyon-wcli.exe" config import %cd%\MyConfig.json --include-secrets --passphrase-file %cd%\passphrase.txt
    "C:\Program Files\Veyon\veyon-wcli.exe" service restart

``/ApplyConfig`` imports the configuration without the encrypted secrets, the second command adds them.

.. attention:: The passphrase file and the trust bundle are secrets. Copy them from a share students can't read and delete local copies after the installation (see :ref:`SecurityTrustBundle`).

Automated installation without the Interception driver:

.. code-block:: none

    veyon-x.y.z-win64-setup.exe /S /NoInterception

Delete all Veyon-related settings during uninstallation:

.. code-block:: none

    C:\Program Files\Veyon\uninstall.exe /ClearConfig
