.. _DeployingAddons:

Deployment
==========

Initial steps
-------------

1. Install Veyon on the reference/teacher computer
2. Install Veyon Add-ons on the reference/teacher computer
3. Import the purchased license file(s)
4. Make changes to the configuration as desired
5. Export the configuration

Automated/silent installation
-----------------------------

Like Veyon itself the add-ons can also be installed in *silent mode* by passing the ``/S`` parameter and optionally ``/D=...``. Please refer to chapter :ref:`AutoInstall` in the administrator manual for details.

The add-ons are installed into the Veyon installation directory (default: ``C:\Program Files\Veyon``). If Veyon has been installed to a different directory, pass the same directory with ``/D=...``. The installer requires administrative rights (otherwise it exits with code 740) and stops and restarts the Veyon Service during the installation.

.. important:: The version numbers of Veyon and Veyon Add-ons have to match exactly (e.g. Veyon 4.11.6 requires Veyon Add-ons 4.11.6). Starting with Veyon 4.11.5 add-ons with a different version are not loaded and the log message ``plugin … is incompatible with this Veyon version and was not loaded`` is written. Therefore always update the add-ons together with Veyon.

Deploying licenses
------------------

Since all licenses are part of a Veyon configuration they can be deployed easily using the well-known mechanisms for :ref:`importing the configuration during installation <InstallationConfigurationImport>`. A configuration containing the licenses can already be imported/applied when the add-ons are not yet installed. This will make the add-ons work instantly whenever they get installed later.

Licenses are only read at program start. After importing a configuration with new licenses, restart the Veyon Service and all other Veyon program components.

