.. index:: Security, Connection security, TLS, Encryption

.. _Security:

Connection security
===================

Starting with Veyon 4.12 all connections between Veyon Master and the computers are encrypted with TLS. This chapter explains how Veyon Master verifies that it talks to the right computer, how certificates are issued and renewed by a certificate authority (CA), and how secrets, directory credentials and log files are protected. The technical background is described in chapter :ref:`Architecture`.

.. contents:: Contents of this chapter
   :local:
   :depth: 1


.. _SecurityOverview:

Overview
--------

Encryption alone protects against eavesdropping, but not against a fake computer: an attacker in the network could pretend to be a student computer and collect logon passwords or show fake screen content. Veyon Master therefore also has to verify the *identity* of every computer. Veyon offers three levels:

.. list-table::
  :widths: 22 39 39
  :header-rows: 1

  * - Level
    - How it works
    - Suitable for
  * - Encrypted (default)
    - After the upgrade or installation the Veyon Service creates a key and a self-signed certificate on every computer. Connections are encrypted, but Veyon Master can't verify the identity of the computers.
    - The state right after the upgrade, until one of the next levels is set up.
  * - Pinned keys
    - The administrator collects the keys of all computers once and stores them in the configuration (*pins*). Veyon Master accepts a computer only with its pinned key.
    - Small installations with few, rarely changing computers.
  * - Certificate authority
    - One computer (the *CA host*) issues certificates for all Veyon computers. They request and renew their certificates automatically. Veyon Master accepts every computer with a valid certificate of the CA for its name or address.
    - Schools and larger installations; recommended.

.. important:: Until pins or a certificate authority are configured, Veyon Master sends logon passwords to computers without verified identity (see :ref:`SecurityCredentialRule`). If you use :ref:`logon authentication <ConfLogonAuthentication>`, set up connection security before relying on it.

All settings are made on the configuration page :guilabel:`Connection security` in Veyon Configurator. It has the following tabs:

* :guilabel:`Status`: the state of this computer – certificate, enrollment, modes, trust anchors and pins – with the buttons :guilabel:`Check`, :guilabel:`Import trust bundle…` and :guilabel:`Enroll now`.
* :guilabel:`Settings`: modes, credential rule, pinned server keys, revoked certificates and the :guilabel:`Harden (require verified TLS)…` button. The sections :guilabel:`Revoked certificates` and :guilabel:`Advanced` are only shown in the advanced view.
* :guilabel:`Certificate authority`: set up or restore a CA, or manage the CA on the CA host.
* :guilabel:`Enrollment requests` and :guilabel:`Issued certificates`: only on the CA host and with administrator privileges.

.. image:: images/security-status-tab.png
   :alt: Tab "Status" of a computer with a self-signed certificate: host certificate, key fingerprint, the hint that other computers can't verify this computer yet, the connection modes, no trust anchors and no pinned keys, and the buttons "Check" and "Import trust bundle…"
   :scale: 75 %
   :align: center


Without administrator privileges the settings can't be changed, and a notice says that administrator privileges are required to change connection security settings. As long as connection security has not been set up, Veyon Configurator also shows an info bar with the buttons to set it up:

.. image:: images/security-info-bar.png
   :alt: Info bar "Connection security is not set up" with the buttons "Set up…" and "Not now"
   :scale: 75 %
   :align: center


.. index:: Server mode, Client mode, Connection modes

.. _SecurityModes:

Connection modes
----------------

Two settings on the :guilabel:`Settings` tab control whether TLS is used:

.. image:: images/security-settings-tab.png
   :alt: Tab "Settings" with the connection modes, the credential rule, the button "Harden (require verified TLS)…", the table of pinned server keys, the revoked certificates and the setting "Connecting by IP address"
   :scale: 75 %
   :align: center


:guilabel:`Incoming connections (this computer)` (``TLS/ServerMode``)
    * :guilabel:`Disabled`: this computer accepts unencrypted connections only.
    * :guilabel:`Optional – accept TLS and unencrypted` (default): this computer accepts TLS and unencrypted connections, e.g. from Veyon Master 4.11.
    * :guilabel:`Required – TLS only`: this computer accepts TLS connections only. Veyon Master 4.11 can no longer connect.

:guilabel:`Outgoing connections (Veyon Master)` (``TLS/ClientMode``)
    * :guilabel:`Disabled`: Veyon Master connects without encryption. Only for computers that can't be updated to Veyon 4.12; not recommended.
    * :guilabel:`TLS (default)`: Veyon Master connects with encryption only. As soon as pins or a CA certificate are configured, it verifies the identity and refuses computers it can't verify. The stored value is ``Prefer``.
    * :guilabel:`Required – verified TLS only`: Veyon Master connects only to computers with verified identity.

.. important:: Veyon Master 4.12 connects to computers with TLS only and therefore can't connect to computers running Veyon 4.11 or older. Upgrade all computers before the teacher computers, see :ref:`UpgradeTo412`.

Further settings:

:guilabel:`Connecting by IP address` (``TLS/IpTargetPolicy``, advanced)
    Decides how Veyon Master verifies a computer that it connects to by IP address (e.g. because the directory contains IP addresses):

    * :guilabel:`Require IP address in certificate`: the certificate must contain this IP address.
    * :guilabel:`Accept certificate of the host name from the directory` (default): the certificate may instead contain the DNS name that the directory stores for this computer. This covers computers with addresses assigned by DHCP. The DNS name comes from an explicit attribute of the directory (LDAP attribute for the DNS host name, e.g. ``dNSHostName``), never from the displayed name.
    * :guilabel:`Accept certificate of the reverse DNS name (insecure in networks without DNS)`: the certificate may contain the name that a reverse lookup of the address yields (and that resolves back to the address). Only for networks without directory host names; any device in the local network may answer such lookups.

``TLS/SniffTimeoutMs`` (hidden, default 200)
    How long a Veyon Server waits for a TLS client before it treats the connection as unencrypted (Veyon Master 4.11). Only increase it if connections over slow links fail.

The modes can also be distributed with the trust bundle (see :ref:`SecurityTrustBundle`).


.. _SecurityConnectionStates:

Connection states in Veyon Master
+++++++++++++++++++++++++++++++++

Veyon Master shows the state of every connection with an icon on the computer tile and a line ``Connection: …`` in the tooltip:

.. image:: images/master-tiles-security.png
   :alt: Computer tiles in Veyon Master with the connection security icons: verified, not verified, unencrypted, temporary key, no encryption support, password not sent, pin mismatch, expired certificate and two computers without icon
   :scale: 60 %
   :align: center

.. list-table::
  :widths: 8 28 64
  :header-rows: 1

  * - Icon
    - State
    - Meaning
  * - |tls-verified|
    - encrypted, identity verified
    - The key is pinned, or the certificate was issued by the configured CA for this computer.
  * - |tls-unverified|
    - encrypted, identity not verified
    - Encrypted, but neither a pin nor a CA certificate is configured on the teacher computer. As soon as one pin or a CA certificate is configured, Veyon Master refuses every computer it can't verify (``pin-mismatch`` or ``untrusted-ca``) instead of showing this state.
  * - |tls-unverified|
    - encrypted with a temporary key, identity not verifiable
    - The computer has no host key and uses a temporary key (see below). Encrypted, but the identity can't be verified, and the :guilabel:`Log in` feature is not available.
  * - |tls-unencrypted|
    - unencrypted
    - Only with outgoing connections set to :guilabel:`Disabled`.
  * - |tls-no-tls| |tls-problem|
    - failed
    - The tile shows a red icon; the first line of the tooltip shows the reason. The red cross stands for *No encrypted connection* and *Password not sent*, the red exclamation mark for a security problem. Identity problems are only shown as *Security problem – please contact your administrator*; the error code is shown in the tooltip. Teachers can't accept or pin keys.

A computer that only speaks unencrypted (Veyon 4.11 or older, or incoming connections set to :guilabel:`Disabled`) is shown with a red cross and the tooltip "No encrypted connection – update Veyon on this computer to 4.12". The status bar of Veyon Master shows how many computers have no verified identity, how many refuse logon passwords and how many have no encryption support; clicking it filters the computers. The error codes are explained in :ref:`TroubleshootingTls`.

.. image:: images/master-status-bar-security.png
   :alt: Status bar entry "5 computer(s) without verified identity, 2 refuse logon passwords"
   :align: center

.. |tls-verified| image:: images/tls-icon-verified.png
   :alt: lock with green check mark
.. |tls-unverified| image:: images/tls-icon-unverified.png
   :alt: lock with blue question mark
.. |tls-unencrypted| image:: images/tls-icon-unencrypted.png
   :alt: open orange lock
.. |tls-no-tls| image:: images/tls-icon-no-tls.png
   :alt: red lock with cross
.. |tls-problem| image:: images/tls-icon-problem.png
   :alt: red lock with exclamation mark

.. index:: Temporary key, Ephemeral key

**Temporary keys:** if a Veyon Server has no access to the host key – e.g. a Linux Wayland session without the system setting ``kernel.yama.ptrace_scope`` (see :ref:`PlatformWayland`), the Veyon Service is not reachable, or the key is damaged – it creates a temporary key that is valid until it restarts. This only happens while incoming connections are set to :guilabel:`Optional`; with :guilabel:`Required – TLS only` a Veyon Server without host key accepts no connections at all. Veyon Master accepts such a key with :guilabel:`TLS (default)` only from computers without pin; a pinned computer or a computer that was verified earlier during the same Veyon Master session is refused. :guilabel:`Required – verified TLS only` never accepts temporary keys.


.. index:: Credential rule, Logon password

.. _SecurityCredentialRule:

Sending logon passwords
+++++++++++++++++++++++

The setting :guilabel:`Send logon passwords to computers without verified identity` (``TLS/AllowCredentialsOverUnverifiedChannel``) controls when Veyon Master sends passwords – for :ref:`logon authentication <ConfLogonAuthentication>` and for the :guilabel:`Log in` feature:

* :guilabel:`Automatic – until connection security is set up` (default): passwords are also sent to computers without verified identity, as long as neither a CA certificate nor a pin is configured on the teacher computer. As soon as one is configured, passwords are only sent to verified computers.
* :guilabel:`Never`: passwords are only sent to verified computers.
* :guilabel:`Always (insecure)`: passwords are sent to every computer, also over unencrypted connections if outgoing connections are set to :guilabel:`Disabled`. A fake computer in the network can collect the passwords. Only use this setting temporarily.

The :guilabel:`Log in` feature never sends a password over an unencrypted connection or to a computer with a temporary key. Key file authentication is not affected by this setting: with TLS the signature is bound to the key of the computer and can't be used for another computer.

.. note:: As soon as a CA certificate or a pin is configured on a teacher computer, Veyon Master refuses computers it can't verify: a computer that still presents its self-signed certificate is shown with *Security problem – please contact your administrator* (``untrusted-ca``) and can't be accessed with any authentication method; a computer with a temporary key is connected, but refuses logon passwords (*Password not sent: identity of this computer not verified*). Therefore import the trust bundle on the controlled computers first and on the teacher computers last.


.. index:: Pin, Pinned key, Fingerprint

.. _SecurityPins:

Pinned server keys
------------------

A pin is an entry ``<computer>=sha256:<fingerprint>`` in ``TLS/PinnedFingerprints``. The computer is the DNS name or IP address that Veyon Master connects to, the fingerprint is the SHA-256 hash of the public key of its certificate. A pin is only valid for this computer.

The table :guilabel:`Pinned server keys` on the :guilabel:`Settings` tab lists the pins. Entries without a computer or with an invalid fingerprint are shown in red as ignored. You can add pins in three ways:

* :guilabel:`Collect from computers…` connects to computers of the directory, to entered computers or to network ranges, shows their keys and pins the selected ones with :guilabel:`Accept selected`.

  .. image:: images/security-pin-collect.png
     :alt: Dialog "Collect from computers" with the computer names, network ranges and the list of found computers with fingerprint, certificate type and the states new, differs, matches, unreachable and no TLS
     :scale: 75 %
     :align: center

* :guilabel:`Add from certificate file…` reads the key from a certificate file (e.g. :file:`host-cert.pem` copied from the computer).
* :guilabel:`Add…` takes the computer name and the fingerprint (shown by ``veyon-cli tls fingerprint`` on the computer).

From the command line use ``veyon-cli tls pins collect`` (see :ref:`CLITls`).

Pin all computers a teacher computer accesses in one go: once the first pin is stored, Veyon Master refuses computers without a pin (``pin-mismatch``).

Collecting keys means: whoever answers now is trusted afterwards. Collect keys at a trusted moment, e.g. right after installing or imaging the computers, and check the result:

* *new*: no pin yet.
* *matches*: the key matches its pin.
* *differs*: the key has changed – the computer has been reinstalled, or another device answers in its place. Such rows are not selected by default. Accept them only if you know the reason.
* *no TLS*: the computer runs Veyon 4.11 or has TLS disabled.
* *cannot be pinned*: e.g. the computer has no host key and uses a temporary key (detail *temporary key (the computer has no host key)*); temporary keys are never pinned. ``veyon-cli tls pins collect`` shows these computers as ``unusable``.
* *unreachable*: try again later.

Computers that share a name or key (e.g. clones of one disk image) are reported as conflict and not pinned.

To revoke a key, remove its pin. After reinstalling a computer collect its new key again. The configuration with the pins must be :ref:`distributed to all teacher computers <ConfImportExport>`.

.. tip:: Pins are independent of validity periods and of a CA. If a CA is set up later, the pins remain valid in addition. A pinned key whose CA-issued certificate has been revoked is refused, though.


.. index:: Certificate authority, CA, PKI, Public key infrastructure

.. _SecurityPki:

Certificate authority
---------------------

With a certificate authority (CA) the computers get their certificates automatically. The CA key never leaves the CA host, and the private key of each computer never leaves the computer.

.. image:: images/pki-overview.png
   :alt: Diagram: the CA host exports a trust bundle with the CA certificate, the enrollment address and an enrollment token; the bundle is imported on all computers and teacher computers; the computers request and renew their certificates at the CA host; Veyon Master verifies the certificates; the administrator approves requests, revokes certificates and handles alarms on the CA host
   :scale: 60 %
   :align: center

The process in short:

1. You set up the CA on one computer with the wizard :guilabel:`Set up classroom trust` (see :ref:`SecurityCaSetup`). The wizard creates and backs up the CA key and opens the *enrollment window*.
2. You export the *trust bundle* (``veyon-trust-bundle.json``) and import it on all Veyon computers (see :ref:`SecurityTrustBundle`).
3. The Veyon Service of every computer creates a new key and requests a certificate from the CA host while the enrollment window is open (*enrollment*). Depending on the *policy* the CA issues it at once or after your approval.
4. Veyon Master accepts every computer that presents a valid certificate of the CA for its name or address.
5. The computers renew their certificates automatically, without window and token (see :ref:`SecurityRenewal`).

.. index:: CA host

.. _SecurityCaHost:

Choosing the CA host
++++++++++++++++++++

Any Veyon computer can be the CA host. It runs the enrollment server in its Veyon Service. Choose it as follows:

* **Scope:** one CA can serve one room, a whole school or several schools. Any number of teacher computers can use one CA. For a whole school or several schools a dedicated administrator computer is recommended.
* **Availability:** the CA host must be reachable while computers enroll and whenever they renew their certificates (see :ref:`SecurityRenewal`). It does not need to run around the clock.
* **Name:** the computers reach the CA host at its enrollment address, e.g. ``https://ca.school.example:11010``. Use a name that all computers resolve (a fully qualified DNS name). The certificate of the CA host contains its host name and fully qualified name, but no IP addresses: an enrollment address with an IP address does not work by default.
* **Network:** TCP port 11010 must be reachable from all computers. On Windows a firewall exception for the Veyon Service is added on the CA host when the CA is set up (if :guilabel:`Enable firewall exception` is enabled); on Linux open the port in the firewall of the CA host. A reverse proxy or port forwarding on the CA host itself is not possible.
* **Security:** whoever controls the CA host can issue certificates for any computer. Protect it like a server: no student access, current updates, restricted administrator access.
* **Directory:** the CA host takes the names of the computers from the Veyon directory (see :ref:`SecurityPolicies`); the directory must contain all computers.

.. _SecurityCaSetup:

Setting up the CA
+++++++++++++++++

Start Veyon Configurator on the future CA host, open the page :guilabel:`Connection security`, tab :guilabel:`Certificate authority`, and click :guilabel:`Set up classroom trust…`. The wizard has the following pages; nothing is stored before the page :guilabel:`Rollout` is confirmed with :guilabel:`Create`.

.. image:: images/pki-ca-tab-no-ca.png
   :alt: Tab "Certificate authority" without CA with the buttons "Set up classroom trust…" and "Restore CA from backup…"
   :scale: 75 %
   :align: center

1. **Scope:** choose :guilabel:`One class / room`, :guilabel:`Whole school` or :guilabel:`Several schools (authority)` and enter the organization. The field :guilabel:`CA name` is filled in from it and can be changed; the CA certificate is named ``Veyon CA <CA name>``.

   .. image:: images/pki-wizard-scope.png
      :alt: Wizard page "Scope" with the scope options and the fields "Organisation" and "CA name"
      :scale: 75 %
      :align: center

2. **Certificate authority on this computer:** shows the name and addresses of this computer and the *enrollment address*. Adjust the address if the computers reach the CA host under another name. The page warns about IP addresses, names without domain and ``.local`` names.

   .. image:: images/pki-wizard-ca-host.png
      :alt: Wizard page "Certificate authority on this computer" with the computer name, its address, the enrollment address and the hint to allow TCP port 11010 in the firewall
      :scale: 75 %
      :align: center

3. **Backup of the CA key:** enter a passphrase (at least 12 characters) and a file name, then click :guilabel:`Create backup`. The wizard writes the encrypted backup, reads it back and verifies it. Store the backup and the passphrase in a safe place outside this computer and confirm it with the check box.

   .. image:: images/pki-wizard-backup.png
      :alt: Wizard page "Backup of the CA key" with passphrase, backup file and the confirmation check box
      :scale: 75 %
      :align: center

   .. attention:: Without the backup, losing or reinstalling the CA host means setting up connection security again on all computers.

4. **Enrollment:** the policy (:guilabel:`Auto` or :guilabel:`Approve`, see :ref:`SecurityPolicies`), the duration of the enrollment window (default 24 hours) and advanced settings (certificate validity, renewal before expiry, name sources).

   .. image:: images/pki-wizard-enrollment.png
      :alt: Wizard page "Enrollment" with the policies Auto and Approve, the duration of the enrollment window and the advanced settings
      :scale: 75 %
      :align: center

5. **Rollout:** :guilabel:`Recommended` sets incoming connections to at least :guilabel:`Optional` and outgoing connections to at least :guilabel:`TLS (default)` (stricter settings are kept), so lessons are not disrupted while the computers request their certificates. :guilabel:`Keep the current settings` leaves the modes unchanged. :guilabel:`Create` stores the CA.

   .. image:: images/pki-wizard-rollout.png
      :alt: Wizard page "Rollout" with the options "Recommended" and "Keep the current settings" and the button "Create"
      :scale: 75 %
      :align: center

6. **Create:** stores the CA, issues the certificate of this computer, opens the enrollment window and saves the settings. If a step fails, :guilabel:`Retry` continues with this step.

7. **Distribute:** :guilabel:`Export trust bundle…` writes the trust bundle. See :ref:`SecurityTrustBundle`.

   .. image:: images/pki-wizard-distribute.png
      :alt: Wizard page "Distribute" with the button "Export trust bundle…" and the ways to import the trust bundle on the other computers
      :scale: 75 %
      :align: center

Alternatively the CA can be created with ``veyon-cli tls ca create --name <NAME> --backup <FILE>`` (see :ref:`CLITls`), followed by ``veyon-cli tls enrollment open`` and ``veyon-cli tls bundle create``.

Afterwards the tab :guilabel:`Certificate authority` shows the CA, the backup state and the enrollment settings:

.. image:: images/pki-ca-tab.png
   :alt: Tab "Certificate authority" on the CA host with subject, key fingerprint, validity and backup state of the CA, the enrollment window, the policy and the advanced enrollment settings
   :scale: 75 %
   :align: center


.. index:: Trust bundle

.. _SecurityTrustBundle:

Distributing the trust bundle
+++++++++++++++++++++++++++++

The trust bundle ``veyon-trust-bundle.json`` contains the CA certificate, the enrollment address, an *enrollment token* and optionally the connection modes. Import it on **all** Veyon computers, teacher computers included:

* Veyon Configurator: page :guilabel:`Connection security`, tab :guilabel:`Status`, :guilabel:`Import trust bundle…`, then :guilabel:`Apply`.
* Command line: ``veyon-cli tls bundle import veyon-trust-bundle.json`` (add ``--yes`` for unattended use; on Windows use ``veyon-wcli``).
* Windows installer: ``/TrustBundle=<FILE>`` imports the bundle during the installation (absolute path; see :ref:`AutoInstall`). Pass it only for the first installation or a deliberate re-import, not with every upgrade: each run replaces the CA certificate, the token and, if contained, the modes.
* Software distribution or configuration management: run the command above with ``--yes`` after the installation.

Importing requires administrator privileges. An interactive import shows the subject and the key fingerprint of the CA: compare it with the fingerprint on the tab :guilabel:`Certificate authority` of the CA host. Within a minute after the import the Veyon Service requests the certificate; the tab :guilabel:`Status` shows the progress.

.. attention:: The enrollment token in the bundle allows any device to request certificates while the enrollment window is open. Treat the bundle like a password: distribute it through a channel students can't read (e.g. not a share readable by everyone) and keep the enrollment window short.

Recommended order:

1. Import the bundle on all controlled computers (student computers, demo sources, terminal servers, computers controlled through the WebAPI or ``veyon-cli feature``).
2. Check on the tab :guilabel:`Enrollment requests` and :guilabel:`Issued certificates` of the CA host (or with ``veyon-cli tls issued list``) that all computers have their certificates.
3. Import the bundle on the teacher computers. From now on Veyon Master only connects to computers it can verify; computers that have not received their certificate yet are shown with a security problem.
4. When all computers are verified, harden the configuration (see :ref:`SecurityHarden`).

Each time the enrollment window is opened or closed, a new token is created and earlier trust bundles become invalid for enrollment. Export a new bundle when you open the window again, e.g. for new computers. Computers that already have a certificate are not affected: they renew without token.


.. index:: Enrollment, Enrollment window, Enrollment policy

.. _SecurityPolicies:

Enrollment window and policies
++++++++++++++++++++++++++++++

New computers can only request certificates while the **enrollment window** is open (tab :guilabel:`Certificate authority`, :guilabel:`Open for` 1 to 168 hours, or ``veyon-cli tls enrollment open --hours <N>``). Renewals are always possible.

The **policy** decides what happens to a request:

.. list-table::
  :widths: 31 23 23 23
  :header-rows: 1

  * - Request
    - :guilabel:`Auto`
    - :guilabel:`Approve`
    - :guilabel:`Closed`
  * - Known computer, first certificate
    - issued at once
    - waits for approval
    - refused
  * - Unknown computer
    - waits for approval
    - waits for approval
    - refused
  * - Computer with a new key (*replace*)
    - waits for approval
    - waits for approval
    - refused
  * - Renewal with proof of the current key
    - issued
    - issued
    - issued

Typical use: :guilabel:`Auto` with a window of 24 hours for the initial rollout, :guilabel:`Approve` for strictly managed environments, :guilabel:`Closed` after the rollout (open the window and change the policy again temporarily when adding computers).

**Known computers:** the CA host never trusts the name a computer claims. A computer is *known* if the Veyon directory contains exactly one computer that matches its source address (the directory contains its IP address), or whose DNS name matches the claimed name and resolves to the source address. The names and addresses of the certificate are taken from this directory entry, never from the request. An IP address is only included if the directory contains the computer with its IP address (static addressing).

.. note:: Names ending in ``.local`` (mDNS) and reverse DNS lookups are not used by default, because any device in the local network can answer them. For networks without DNS server they can be allowed with :guilabel:`Accept mDNS (.local) names` and :guilabel:`Accept reverse DNS names` in the advanced enrollment settings. Use the policy :guilabel:`Approve` then.

**Approving requests:** the tab :guilabel:`Enrollment requests` lists the requests that wait for a decision:

.. image:: images/pki-enrollment-requests.png
   :alt: Tab "Enrollment requests" with two requests: an unknown computer with an unverified claimed name and a known computer waiting because of the policy
   :scale: 75 %
   :align: center

* Names of unknown computers are marked as *unverified*. Before approving, check that the source address and the name belong to the computer you expect, e.g. against the directory or at the computer itself.
* A *replace* request (orange "key changed" mark) comes from a computer that has a valid certificate already but presents a new key – after a reinstallation, or from another device. Approving it revokes the earlier certificates of these names.
* :guilabel:`Approve…` lets you edit the DNS names and IP addresses of the certificate. Several selected requests can be approved at once only if their names are unchanged; replace requests and unverified names need the single approval.
* :guilabel:`Reset host…` pre-approves the next request of a computer name for 24 hours, e.g. before reinstalling the computer (``veyon-cli tls reset-host <NAME>``).

Pending requests expire after 14 days. The computer then requests again with a new key.

.. _SecurityNewCertificate:

Every request for a new certificate – also after :guilabel:`Reset host…`, a replace request, for a revoked or a cloned computer – needs an open enrollment window, a policy other than :guilabel:`Closed` and a trust bundle of the current window on the computer. After the rollout therefore open the window, export a new trust bundle and import it on the computer concerned. A pre-approval only applies to computers known from the directory; requests of unknown computers still wait for approval. Only renewals work without window and token.

.. index:: Renewal, Certificate validity, Holidays

.. _SecurityRenewal:

Certificate validity and renewal
++++++++++++++++++++++++++++++++

* Certificates of the computers are valid for 730 days (:guilabel:`Certificate validity`, ``TLS/Enrollment/CertValidityDays``, 30 to 1095 days). The CA itself is valid for 10 years.
* The Veyon Service renews the certificate automatically from 180 days before expiry (:guilabel:`Renewal before expiry`, ``TLS/Enrollment/RenewBeforeDays``, at most half the validity). Every renewal creates a new key.
* A renewal needs no enrollment window and no token: the computer proves possession of its current key. Renewals work with every policy, :guilabel:`Closed` included.
* **Holidays and long downtimes:** a computer that was switched off for months renews on its next start – it is still inside the renewal period, or at worst inside the grace period of 180 days after expiry, during which a renewal is still accepted. The CA host must be reachable then. A computer whose certificate expired more than 180 days ago has to enroll again (window and token, approval depending on the policy).
* The clocks of all computers must be correct to within 5 minutes; larger differences are reported as ``clock-skew``.

The self-signed certificate that the Veyon Service creates without CA is valid for 10 years and is not renewed.

.. index:: Revocation, Revoke certificate

.. _SecurityRevocation:

Revoking certificates
+++++++++++++++++++++

Revoke the certificate of a computer that was stolen, sold or decommissioned:

* tab :guilabel:`Issued certificates`, select the certificate, :guilabel:`Revoke…`, or
* ``veyon-cli tls revoke <NAME|SERIAL>`` on the CA host.

.. image:: images/pki-issued-certificates.png
   :alt: Tab "Issued certificates" with the filter, the state selection, an issued certificate of a computer and the buttons "Revoke…", "Remove superseded…" and "Export list (CSV)…"
   :scale: 75 %
   :align: center

The serial numbers of revoked certificates are written to ``TLS/RevokedSerials`` in the configuration of the CA host. Veyon Master only refuses them after this configuration has been **distributed to the teacher computers** (export and import, GPO or configuration management); there is no online revocation check. Remove the computer from the directory as well. Revoked computers can't renew; a revoked computer only gets a new certificate through an approved replace request (see :ref:`requesting a new certificate <SecurityNewCertificate>`).

If pins exist for the names of the certificate, the confirmation lists them. Remove or replace them as well: a pin of a CA-issued certificate is refused once the certificate is revoked, a pin of a self-signed key is not affected.

Every renewal adds an entry to the issue log. :guilabel:`Remove superseded…` (``veyon-cli tls issued compact <NAME>``) removes the superseded certificates of a computer from the issue log; it offers to add those that are still valid to ``TLS/RevokedSerials``.

.. index:: Key theft, Alarm

.. _SecurityKeyTheftAlarm:

Key-theft alarm
+++++++++++++++

When a certificate is renewed, the old one becomes *superseded*. If later someone renews with the key of a superseded certificate, a copy of the key is probably in other hands: either a thief renewed first and the real computer is refused, or the real computer renewed and the copied key was used afterwards. (A computer that lost the answer to its renewal and created a new key looks the same.)

The CA host refuses such a renewal and raises a persistent alarm:

* the tab :guilabel:`Certificate authority` shows a red row per alarm with the names, both serial numbers, the source address, the time of the first and last attempt and the number of attempts,
* the tab :guilabel:`Status` shows a red row with a link,
* ``veyon-cli tls ca show`` lists the alarms and exits with code 1 while alarms exist, so monitoring can check it.

.. image:: images/pki-key-theft-alarm.png
   :alt: Two key-theft alarms on the tab "Certificate authority", each with the buttons "Revoke and reset host…" and "Acknowledge…"
   :scale: 75 %
   :align: center

Nothing is blocked automatically. Check the computer, then:

* :guilabel:`Revoke and reset host…` revokes all certificates of the names of the alarm (also both serial numbers if they are missing in the issue log), pre-approves the next request of the first name and acknowledges the alarm. Distribute the configuration afterwards (see :ref:`SecurityRevocation`). The computer then needs a new certificate (see :ref:`requesting a new certificate <SecurityNewCertificate>`).
* :guilabel:`Acknowledge…` (``veyon-cli tls ca acknowledge-alarm <SERIAL>``) removes the alarm without further action, e.g. if the computer lost its renewal answer. A further attempt raises it again.

.. index:: CA backup, Restore CA, CA compromise

.. _SecurityCaBackup:

CA backup, restore and replacement
++++++++++++++++++++++++++++++++++

* **Further backups:** :guilabel:`Export CA key backup…` or ``veyon-cli tls ca export-key <FILE> [--with-issue-log]`` writes and verifies another encrypted backup. The enrollment token key is not part of the backup; a restore creates a new one, which invalidates earlier trust bundles.
* **Restore or move the CA:** on a computer without CA click :guilabel:`Restore CA from backup…` on the tab :guilabel:`Certificate authority` or run ``veyon-cli tls ca import-key <FILE>``. If the backup contains no issue log, renewals of certificates the CA host doesn't know any more wait for approval as replace requests, and a warning is shown until this is resolved. If the CA host gets a new name or address, change the enrollment address (``TLS/Enrollment/Url``) and distribute a new trust bundle.
* **Replacing the CA** (e.g. before it expires after 10 years): set up a new CA and distribute its trust bundle. Certificates of the old CA can't be renewed by the new one, so all computers enroll again while the window is open.
* **Compromised CA host** (CA key or backup and passphrase stolen): revoking certificates does not help, as the attacker can issue new ones. Create a new CA on a clean computer, distribute a bundle with **only** the new CA to all computers and teacher computers, and let all computers enroll again (policy :guilabel:`Approve` or a short :guilabel:`Auto` window). This is a full rollout.
* **Trust bundle in the wrong hands:** :guilabel:`Revoke all enrollment tokens…` (``veyon-cli tls token revoke-all``) makes all trust bundles created so far useless for enrollment. Open a new window and export a new bundle when needed.


.. index:: Harden, Require verified TLS

.. _SecurityHarden:

Hardening
---------

Once all computers have a verified identity (CA certificates or pins), require verified TLS: on the tab :guilabel:`Settings` click :guilabel:`Harden (require verified TLS)…`.

.. image:: images/pki-harden-dialog.png
   :alt: Dialog "Harden (require verified TLS)" with the list of computers, the button "Test connections" and the results "verified", "not verified – untrusted" and "unreachable"
   :scale: 75 %
   :align: center

The dialog takes the computers from the issue log (on the CA host) or from the directory and tests whether Veyon Master can verify each of them – TLS handshake only, no logon data is sent. :guilabel:`Require verified TLS` then sets incoming and outgoing connections to :guilabel:`Required` in the local configuration; if computers were reached but not verified, it asks again. Afterwards distribute the configuration to all computers.

.. attention:: Requiring TLS for incoming connections locks out Veyon Master 4.11, which only connects without TLS. Harden once the last Veyon Master 4.11 has been updated. A Veyon Server without host key accepts no connections at all once incoming connections are :guilabel:`Required`: make sure beforehand that no computer uses a temporary key (see :ref:`PlatformPtraceScope` for Wayland sessions).

Also check the credential rule (:ref:`SecurityCredentialRule`): it should be :guilabel:`Automatic` or :guilabel:`Never`, never :guilabel:`Always (insecure)`.


.. index:: Disk image, Imaging, Clone, Cloned computers

.. _SecurityImaging:

Disk images and cloned computers
--------------------------------

Every computer needs its own host key. A disk image of an installed computer contains its key and certificate; all computers installed from it would share one identity.

**Before capturing an image** of a computer on which Veyon has run, stop the Veyon Service and remove:

* from the secret store: ``tls/hostKey``, ``tls/hostKey.next`` and ``tls/enrollmentRequestId`` – the files :file:`/etc/veyon/secrets.d/tls__hostKey`, :file:`tls__hostKey.next` and :file:`tls__enrollmentRequestId` on Linux, the same names in :file:`%ProgramData%\\Veyon\\secrets` on Windows,
* the host certificate and a :file:`.next` file next to it – :file:`/var/lib/veyon/tls/host-cert.pem` and :file:`host-cert.pem.next` (Linux), :file:`%ProgramData%\\Veyon\\tls\\host-cert.pem` and :file:`host-cert.pem.next` (Windows),
* :file:`enrollment.json` in the same directory.

Uninstalling Veyon, also with ``/ClearConfig``, does not remove these files. On its first start every clone then creates its own key: without CA together with a self-signed certificate, with an imported trust bundle it requests its own certificate. If you use pins, collect the keys after deploying the image.

.. caution:: Never capture an image of the CA host. Its secret store contains the CA key.

**Clone detection:** if an image was captured without these steps, Veyon detects the clones as far as possible:

* The Veyon Service records the host name under which it installed a certificate. If the host name changes (a clone is renamed after deployment), the certificate is considered another computer's certificate. After this mismatch has been seen for at least an hour of uptime in at least three checks – so a short-term wrong host name does not count – the service requests a new certificate with a new key; until then it does not renew the old one. The tab :guilabel:`Status` and ``veyon-cli tls enroll`` show "The installed certificate belongs to another computer (cloned or renamed)". The new request needs an open enrollment window (see :ref:`requesting a new certificate <SecurityNewCertificate>`).
* A certificate without such a record (installed by an earlier version) is compared with the host names and addresses of the computer.
* The CA host gives the stored answer for a pending request only to the same computer (same source address and name). Clones of an image captured during the enrollment get a refusal and start over with a new key.

A self-signed certificate is not replaced automatically. Clones without CA keep sharing one key until you remove it as described above.


.. index:: Secret store, Secrets, Passwords

.. _SecuritySecretStore:

Secret storage
--------------

Passwords and keys are no longer stored in the configuration. Veyon 4.12 keeps them in a secret store that only administrators and the Veyon Service can read:

* **Linux:** :file:`/etc/veyon/secrets.d`, owner root, mode ``0700``; one file per secret, mode ``0600``.
* **Windows:** :file:`%ProgramData%\\Veyon\\secrets`, accessible only for SYSTEM and administrators, contents additionally encrypted with the Windows data protection API.

The configuration contains only references (``secret:ldap/bindPassword``). In Veyon Configurator password fields show the state (:guilabel:`stored securely`, :guilabel:`not set`, :guilabel:`legacy value, will be migrated`, :guilabel:`changed, will be stored securely when applied`) with the buttons :guilabel:`Change…` and :guilabel:`Remove`; the stored value is never displayed. Without administrator privileges the fields are disabled and, unless they hold a legacy value, show :guilabel:`requires administrator privileges`.

.. image:: images/security-secret-field-states.png
   :alt: The states of a password field: not set, stored securely, legacy value (will be migrated), changed but not applied yet and without administrator privileges, each with the buttons "Change…" and "Remove" (disabled where not applicable)
   :scale: 75 %
   :align: center

When upgrading, the Veyon Service moves the passwords of the LDAP and external VNC server configuration into the secret store and removes them from the configuration (see :ref:`UpgradeTo412`).

* **Configuration export:** a normal export contains no secrets. ``veyon-cli config export <FILE> --include-secrets`` adds them, encrypted with a passphrase of at least 12 characters (see :ref:`ConfigurationManagement`). Importing such a file requires administrator privileges and the passphrase.
* **Backups:** exclude :file:`/etc/veyon/secrets.d` from tools such as ``etckeeper`` and unencrypted backups, or encrypt these backups.
* **Reset:** resetting the configuration removes the stored secrets of the plugins (e.g. the LDAP bind password). Everything connection security stores is kept: host key, enrollment token and, on the CA host, the CA keys, issue log and requests, as well as the backup of the pre-migration configuration.


.. index:: Directory credentials, Bind password

.. _SecurityDirectoryCredentials:

Directory credentials
---------------------

Every Veyon Service runs the directory backend for its computer (see :ref:`ArchitectureDirectoryBroker`), so the directory credentials (e.g. the LDAP bind password) are stored in the secret store of **every** computer. A local administrator of any computer, or anyone with access to a stolen computer or an unencrypted backup, can read them. Therefore:

* Use a dedicated **read-only** bind account with only the permissions Veyon needs for its queries.
* Change the password of this account when a computer is lost or decommissioned.
* Distribute the password with an encrypted configuration export (``--include-secrets``), never with a plain configuration.

The same applies to the client secret or certificate key of the :ref:`Entra ID connector <EntraIdConnector>`.


.. index:: Logging, Privacy, GDPR, Personal data

.. _SecurityLogging:

Logging and privacy
-------------------

Veyon log files and the PKI data of the CA host contain personal data such as user names, computer names and IP addresses. Veyon logs only what is needed for operation and troubleshooting:

* Connections: source address, authentication method, user name, access control decision.
* Connection security: TLS errors with address and error code, certificate changes, enrollment results (request IDs shortened to 8 characters).
* The CA host additionally keeps requests (claimed name, source address, key fingerprint, approver) and an issue log of all certificates.

Veyon does not log passwords, keys, tokens, secret feature arguments (e.g. the password of the :guilabel:`Log in` feature) or screen content. Never pass secrets as command line arguments.

**Retention:** completed requests are deleted 30 days after their final state, entries of the issue log 180 days after the certificate expired. Log files are kept according to the :ref:`logging settings <RefLogging>`.

**Locations:** since Veyon 4.12 log files are written depending on the privileges of the process:

* Veyon Service and other processes running as root (Linux): :file:`/var/log/veyon`.
* Processes running as SYSTEM or elevated (Windows): :file:`%ProgramData%\\Veyon\\logs`.
* Processes of logged on users: the configured :ref:`log file directory <RefLogFileDirectory>`, on Linux in a subdirectory :file:`veyon-<login name>`.

The log level should stay at :guilabel:`Warnings and errors` in normal operation. This section is no legal advice; check the requirements that apply to your organization.


.. index:: Residual risks

.. _SecurityResidualRisks:

Known limitations
-----------------

The following limitations are known and accepted in Veyon 4.12. Most of them end with Veyon 5.

* **Encrypted but unverified:** until pins or a CA are set up, an attacker in the network can pretend to be a computer (man in the middle). With the default credential rule logon passwords are sent to such computers.
* **Veyon Master 4.11:** computers with incoming connections set to :guilabel:`Optional` still accept unencrypted connections from Veyon Master 4.11. Set them to :guilabel:`Required` once no Veyon Master 4.11 is left (:ref:`SecurityHarden`).
* **Logon authentication:** the password of the teacher reaches every accessed computer, where it is checked. A student with administrator rights on a computer could capture it. Key file authentication avoids this.
* **Compromised computer:** a computer with a valid certificate is verified as itself, even if it has been taken over. TLS proves the identity of a computer, not its integrity.
* **Revocation delay:** revoked certificates are refused only after the configuration has been distributed; there is no online revocation check.
* **Enrollment token:** while the window is open, anyone who has the token can request certificates. Keep windows short, use :guilabel:`Approve` where possible and distribute the bundle securely.
* **CA host:** whoever controls the CA host can issue any certificate. Recovery from a compromise is a full rollout (:ref:`SecurityCaBackup`).
* **Directory credentials** are stored on every computer (:ref:`SecurityDirectoryCredentials`).
* **Linux Wayland:** the capture helper runs as the logged on user; a student can show fake screen content of their own computer to Veyon or interfere with input on it. The memory and the host key of the Veyon Server remain protected.
* **Demo:** the demo is protected per viewer. A viewer with an unencrypted or unverified connection weakens the protection of that viewer's demo connection.
* **Plugins:** every plugin and add-on loaded into the Veyon Service, Veyon Configurator or Veyon CLI can read all secrets. Only install plugins from trusted sources.
