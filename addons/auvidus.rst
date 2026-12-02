.. _Auvidus:

Auvidus
=======

General
-------

The Veyon Auvidus add-on allows managing the access to audio, video and USB devices on the student computers. With a single click the teacher can mute audio outputs (speakers, headsets) and microphones as well as disable webcams and USB drives, e.g. during exams or to prevent distractions. All devices can be unmuted or unlocked again at any time.

The state is applied client-side on the student computers. Muted or disabled devices are enforced continuously, i.e. the Veyon Server reapplies the state every 3 seconds so that users can't simply unmute a device or plug in another USB drive to circumvent the lock.


Initial setup
-------------

First of all the Veyon Add-ons package needs to be installed. Make sure to download and install the version corresponding to your Veyon installation, i.e. the version numbers of Veyon and Veyon Add-ons have to match exactly (e.g. Veyon 4.11.6 requires Veyon Add-ons 4.11.6). Please refer to :ref:`DeployingAddons` for further information.

.. important:: The add-on has to be installed on the teacher computers **and** on all student computers, since the devices are locked locally on the student computers.

After the installation has completed, you'll see some new configuration pages in the Veyon Configurator program. One of them is called :guilabel:`Auvidus` and allows to set up the add-on. In most cases you can leave the default settings and continue with deploying the add-on to the student computers.

.. important:: If you make changes to the configuration, remember to always deploy the updated configuration to the student computers! The start behavior is evaluated on the student computers only.

Usage
-----

In Veyon Master the add-on adds two buttons to the toolbar. Each button opens a menu which applies the selected action to the selected computers (or all computers if none are selected):

Audio control
    :guilabel:`Mute audio outputs`
        Mutes speakers, headsets etc.

    :guilabel:`Unmute audio outputs`
        Unmutes speakers, headsets etc. again.

    :guilabel:`Mute microphones`
        Mutes all microphones.

    :guilabel:`Unmute microphones`
        Unmutes all microphones again.

Device control
    :guilabel:`Disable webcams`
        Disables all webcams.

    :guilabel:`Unlock webcams`
        Enables all webcams again.

    :guilabel:`Disable USB drives`
        Disables all USB storage devices.

    :guilabel:`Unlock USB drives`
        Enables all USB storage devices again.

The state of each device type is controlled independently, e.g. microphones can be muted while the audio outputs remain usable.

Start behavior
--------------

The :guilabel:`Start behavior` section on the :guilabel:`Auvidus` configuration page defines the state applied when the Veyon Service starts (e.g. after a reboot). It can be configured separately for :guilabel:`Audio outputs`, :guilabel:`Microphones`, :guilabel:`Webcams` and :guilabel:`USB drives`:

Retain previous state
    The state of the devices is not changed when the Veyon Service starts. This is the default for all device types.

Mute / Disable
    The devices are muted or disabled when the Veyon Service starts. This state is enforced continuously until the devices are unmuted or unlocked via Veyon Master.

Unmute / Enable / Unlock
    The devices are unmuted or enabled when the Veyon Service starts. This can be used to make sure all devices are usable again after a reboot.

The settings are stored in the configuration keys ``Auvidus/AudioStartBehavior``, ``Auvidus/MicrophonesStartBehavior``, ``Auvidus/WebcamsStartBehavior`` and ``Auvidus/UsbStorageDevicesStartBehavior``.

Supported devices
-----------------

The devices affected by the individual actions differ depending on the operating system:

Windows
    * **Audio outputs:** only the default audio output device is muted.
    * **Microphones:** all active audio input devices are muted.
    * **Webcams:** all devices of the device class *Camera* are disabled. Webcams which are registered in a different device class (e.g. *Image*) are not affected.
    * **USB drives:** all disk drives connected via the *USB Mass Storage* driver (``USBSTOR``) are disabled. USB drives using the *USB Attached SCSI* protocol (UASP), optical drives, SD card readers and devices connected via MTP (e.g. smartphones) are not affected.

Linux
    * **Audio outputs:** the default audio output (sink) of PulseAudio or PipeWire is muted.
    * **Microphones:** the default audio input as well as all other audio inputs (except for monitor sources) are muted.
    * **Webcams:** all USB Video Class (UVC) devices are disabled.
    * **USB drives:** all USB mass storage devices are disabled. Starting with Veyon Add-ons 4.11.6, USB devices holding the system (e.g. when booting from USB) and USB drives mounted outside of ``/media``, ``/run/media`` and ``/mnt`` (e.g. via ``/etc/fstab``) are excluded.

Demo mode
---------

Without a valid license, the devices can be muted or disabled in demo mode for a fixed time of 5 minutes. The remaining time is displayed and cannot be extended by triggering the actions repeatedly. Afterwards all devices are unmuted and unlocked again automatically.

With a valid license, the actions can only be used if the number of computers displayed in Veyon Master does not exceed the number of computers covered by the license. See :ref:`Licensing` for details.

Command line interface
----------------------

The add-on does not provide an own CLI module. However the actions can be triggered on remote computers via the ``feature`` module of ``veyon-cli`` (see :ref:`CommandLineInterface`) using the following feature names:

.. list-table::
   :header-rows: 1

   * - Action
     - Feature name
   * - Mute audio outputs / Unmute audio outputs
     - ``MuteAudio`` / ``UnmuteAudio``
   * - Mute microphones / Unmute microphones
     - ``MuteMicrophones`` / ``UnmuteMicrophones``
   * - Disable webcams / Unlock webcams
     - ``DisableWebcams`` / ``EnableWebcams``
   * - Disable USB drives / Unlock USB drives
     - ``DisableUsbDrives`` / ``EnableUsbDrives``

Example::

    veyon-cli feature start 192.168.1.2 MuteMicrophones

.. note:: Up to Veyon Add-ons 4.11.5 the features for USB drives were named ``DisableUsbDevices`` and ``EnableUsbDevices``. Scripts using these names have to be adjusted.

The license is read from the configuration of the computer running ``veyon-cli``. Without a valid license, the state is restored after 5 minutes as in demo mode.

Troubleshooting
---------------

If a device can't be muted or disabled, check the log files of the Veyon Service and Veyon Server on the affected student computer for warnings. For further details set the log level to :guilabel:`Debug messages and everything else` (see :ref:`RefLogLevel`). On Windows, each warning is logged only once even though the state is applied repeatedly.

* On Linux the tool ``pactl`` is used for muting audio devices. Make sure it is installed (e.g. package ``pulseaudio-utils`` on Debian and Ubuntu) and the log does not contain messages like ``Failed to start pactl`` or ``Command failed``.
* On Linux, if the system disks can't be determined (message ``failed to determine disks holding the system``), no USB drives are disabled in order to not lock the system itself.
* On Windows, check in the device manager whether the webcam is listed in the device class *Cameras* and whether the USB drive uses the ``USBSTOR`` driver.

Limitations
-----------

* In Veyon 4.11 only the default audio output is muted. Audio devices which are not set as default device remain usable.
* On Linux, webcams and USB drives can't be locked in Wayland sessions.
* The add-on is not suitable for terminal servers or other multi-user systems since the state applies to the whole computer and therefore to all sessions.
