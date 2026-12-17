.. index:: Getting started, Quick start, First steps, Initial configuration

.. _GettingStarted:

Getting started
===============

This chapter guides you through a first, complete setup of Veyon: from the decisions to take before the installation to a classroom in which Veyon Master verifies every computer. The individual steps are described in detail in the following chapters; this chapter links to them.

.. contents:: Contents of this chapter
   :local:
   :depth: 1


Decisions before the installation
---------------------------------

Take the following decisions first. They determine which settings you need and how you distribute them.

.. list-table::
  :widths: 22 39 39
  :header-rows: 1

  * - Topic
    - Options
    - Recommendation
  * - Authentication (:ref:`ConfAuthenticationMethods`)
    - *Key file authentication*: teachers use a private key that is stored on the teacher computers only. *Logon authentication*: teachers enter their username and password; requires the same user accounts on all computers.
    - Key file authentication: no passwords are sent to the student computers, and access is controlled by who can read the private key.
  * - Locations and computers (:ref:`RefNetworkObjectDirectory`)
    - *Builtin*: rooms and computers are entered in Veyon Configurator and distributed with the configuration. *LDAP/AD* or the *Entra ID connector*: read from a directory.
    - Builtin for a few rooms; a directory for larger installations. With LDAP, prepare a dedicated read-only bind account (see :ref:`SecurityDirectoryCredentials`).
  * - Connection security (:ref:`Security`)
    - *Pinned keys*: the keys of all computers are collected once. *Certificate authority*: one computer issues certificates for all computers.
    - A certificate authority. Choose the CA host: a teacher computer for one room, a dedicated administrator computer for a whole school (see :ref:`SecurityCaHost`).
  * - Access control (:ref:`ConfAccessControl`)
    - None, user groups, or detailed rules.
    - At least restrict access to the group of teachers.
  * - Distribution
    - Manually with Veyon Configurator, with the installer parameter ``/ApplyConfig`` (Windows), with Veyon CLI or a configuration management system.
    - Automated (see :ref:`AutoInstall` and :ref:`ConfigurationManagement`).

Also check the :ref:`requirements <Installation>` and that the :ref:`network ports <ArchitecturePorts>` are open.


Step 1: install a teacher computer and a test computer
------------------------------------------------------

Install Veyon on one teacher computer (with Veyon Master) and on one student computer for testing (Veyon Master can be deselected there), see :ref:`Installation`. Every computer runs the Veyon Service, the teacher computer as well.

After the installation the Veyon Service creates a key and a self-signed certificate on each computer: from the beginning all connections are encrypted, but not yet verified.


Step 2: configure Veyon on the teacher computer
-----------------------------------------------

Start Veyon Configurator on the teacher computer and set up the basic configuration (see :ref:`Configuration`):

1. **Locations and computers:** with the builtin directory add a room and the test computer on the page :guilabel:`Locations & computers` (:ref:`ConfLocationsAndComputers`); with LDAP follow chapter :ref:`LDAP`.
2. **Authentication:** for key file authentication create a key pair on the page :guilabel:`Authentication keys` and set the access group of the private key to the group of teachers (:ref:`key file authentication <ConfKeyFileAuthentication>`).
3. **Access control:** allow access for the teachers (:ref:`ConfAccessControl`). Make sure the teachers may also access their own computer: Veyon Master needs this for the directory and the demo.
4. Click :guilabel:`Apply`.


Step 3: set up connection security
----------------------------------

On the computer that shall be the CA host (here: the teacher computer, or a separate administrator computer with the same configuration):

1. Open the page :guilabel:`Connection security`, tab :guilabel:`Certificate authority`, and click :guilabel:`Set up classroom trust…`.
2. Follow the wizard (:ref:`SecurityCaSetup`): choose the scope, check the enrollment address, create and store the backup of the CA key, choose the policy :guilabel:`Auto` and the recommended rollout mode.
3. On the last page export the trust bundle ``veyon-trust-bundle.json``. Keep it like a password.

For a few computers you can instead pin their keys (:ref:`SecurityPins`) after step 4.


Step 4: distribute and test
---------------------------

1. Export the configuration on the teacher computer (:guilabel:`File` → :guilabel:`Save settings to file`, see :ref:`ConfImportExport`). With LDAP use ``veyon-cli config export <FILE> --include-secrets`` so that the bind password is included in encrypted form.
2. On the test computer import the configuration, the public key (key file authentication) and the trust bundle (:guilabel:`Connection security` → :guilabel:`Status` → :guilabel:`Import trust bundle…`), then click :guilabel:`Apply`.
3. Wait until the tab :guilabel:`Status` shows that the certificate has been received (usually within a minute).
4. Import the trust bundle on the teacher computer as well – if it is the CA host, this is already done.
5. Start Veyon Master on the teacher computer. The tile of the test computer shows the screen and, in the tooltip, ``Connection: encrypted, identity verified``.

If something doesn't work, see :ref:`Troubleshooting`; ``veyon-cli tls check`` shows the state of connection security on a computer.


Step 5: roll out
----------------

1. Install Veyon on all student computers, e.g. silently with ``/ApplyConfig`` and ``/TrustBundle`` (:ref:`AutoInstall`), and import the public key. On Linux, import the trust bundle with ``veyon-cli tls bundle import --yes <FILE>``.
2. Check on the CA host (tab :guilabel:`Issued certificates` or ``veyon-cli tls issued list``) that all computers have received their certificates. Approve waiting requests on the tab :guilabel:`Enrollment requests`.
3. Install the further teacher computers last, with the configuration, the private key (readable by teachers only) and the trust bundle.

.. note:: When upgrading an existing Veyon 4.11 installation, the order matters: Veyon Master 4.12 can't connect to computers running Veyon 4.11. See :ref:`UpgradeTo412`.

.. important:: Don't install computers from a disk image that already contains a Veyon host key. See :ref:`SecurityImaging` for preparing images.


Step 6: after the rollout
-------------------------

* Close the enrollment window or set the policy to :guilabel:`Closed`. Renewals continue automatically; open the window again when adding computers.
* Require verified connections with :guilabel:`Harden (require verified TLS)…` and distribute the configuration (:ref:`SecurityHarden`).
* Keep the backup of the CA key and its passphrase in a safe place, apart from the CA host.
* Make sure the CA host is reachable regularly, e.g. after long holidays (:ref:`SecurityRenewal`).


Checklist
---------

* [ ] Veyon Service runs on all computers, teacher computers included.
* [ ] Ports 11100 and 11400 are open on all computers, 11010 on the CA host.
* [ ] Locations and computers appear in Veyon Master.
* [ ] Teachers can access all computers including their own.
* [ ] The CA key backup is stored outside the CA host.
* [ ] All computers show ``encrypted, identity verified``; the status bar of Veyon Master shows no computers without verified identity.
* [ ] The enrollment window is closed and incoming and outgoing connections are set to :guilabel:`Required`.
