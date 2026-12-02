.. _Licensing:

Licensing
=========

General
-------

All commercial addons for Veyon require a valid license. A license is valid for a specific addon and a certain installation ID. The unique installation ID is created upon the first installation of Veyon and is part of the program configuration. You should never change the installation ID e.g. by editing the configuration JSON file since this will make your licensed addons not work any longer.

The installation ID is displayed in the :guilabel:`Information` section of the :guilabel:`Licensing` configuration page along with the :guilabel:`Addons available for licensing`. Starting with Veyon 4.11 the installation ID (configuration key ``Core/InstallationID``) can be changed with the :guilabel:`Change` button, e.g. to use licenses which have been issued for the installation ID of a previous installation. The entered ID has to be a valid UUID, otherwise the current installation ID is kept. Click on the :guilabel:`Apply` button to save the changed installation ID permanently.

Installing a license
--------------------

After having received one or multiple license files they can be installed through the :guilabel:`Licensing` configuration page in the Veyon Configurator. Click on the :guilabel:`+` button (:guilabel:`Add license from file`) to select the license file (``*.vlf``) and import it. After a successful import the licenses and additional information (:guilabel:`ID`, :guilabel:`Add-on`, :guilabel:`Valid until`, :guilabel:`Sites`, :guilabel:`Computers` and :guilabel:`Licensee`) show up in the table. Click on the :guilabel:`Apply` button to save the imported licenses permanently.

If the import fails, one of the following error messages is shown:

* *Could not open the license file for reading!*
* *The selected license file does not contain valid data.*
* *The selected license file could not be verified.*
* *The selected license file is not valid for this installation.*
* *The selected license file is expired.*
* *The license is already installed.*

The message *not valid for this installation* means that the license has been issued for a different installation ID.

In order to access the licensed addons you have to restart all Veyon-related program components since licenses are only read at program start. Usually restarting the Veyon Configurator is sufficient since you'll first have to configure the new addons anyway.

Number of licensed computers
----------------------------

A license may be limited to a certain number of computers (column :guilabel:`Computers`). This number is compared with all computers shown in Veyon Master, not only with the selected ones. If more computers are shown, the add-on displays a corresponding message and does not perform the action. In this case reduce the number of displayed computers or upgrade the license.

Demo mode
---------

Without a valid license, the add-ons can be tested in demo mode for 5 minutes. Since Veyon Add-ons 4.11.6 this period is the same for all add-ons and starts with the first use of the respective function. Activating a function again does not extend the period. For add-ons providing a network object directory such as Network Discovery and Entra ID Connector, the period starts with Veyon Master. For the Screen Recorder it starts with the first running recording.

Transferring installed licenses to other computers
--------------------------------------------------

If you want to use Veyon Master with the addons on other computers, you have to transfer the licenses to them. You can easily do this by exporting the configuration on the computer on which you imported the licenses. The exported configuration then contains both the installation ID and the imported licenses. It can be imported on all client computers as desired. See chapter :ref:`ConfImportExport` in the administrator manual for details.

Command line interface
----------------------

There's a CLI module ``licensing`` which allows managing licenses at the command line:

.. describe:: add <LICENSE FILE>

    This command imports the license in the given file into the local configuration. If the import fails, the same error messages as in the Veyon Configurator are printed.

.. describe:: show

    This command shows details on all installed licenses, i.e. ID, feature, expiry date, number of sites and computers as well as the licensee.

.. describe:: remove <LICENSE ID>

    This command removes the license with the specified ID.
