.. _ScreenRecorder:

Screen Recorder
===============

General
-------

The Veyon Screen Recorder add-on allows recording the screens of the student computers into video files on the teacher computer. One video file is created for each recorded computer. This can be used e.g. for documenting exams or for reviewing the work of the students afterwards.

The recordings are based on the screen contents Veyon Master receives for the monitoring view. Therefore no additional data is transferred over the network and nothing is stored on the student computers. The videos are encoded in H.264 format via FFmpeg using the x264 encoder or, on Windows, optionally the Media Foundation encoder.


Initial setup
-------------

First of all the Veyon Add-ons package needs to be installed. Make sure to download and install the version corresponding to your Veyon installation, i.e. the version numbers of Veyon and Veyon Add-ons have to match exactly (e.g. Veyon 4.11.6 requires Veyon Add-ons 4.11.6). Please refer to :ref:`DeployingAddons` for further information.

.. note:: The add-on only has to be installed on the teacher computers. The student computers only require a regular Veyon installation.

After the installation has completed, you'll see some new configuration pages in the Veyon Configurator program. One of them is called :guilabel:`Screen recorder` and allows to set up the add-on. In most cases you can start with the default settings.

Configuration
-------------

Output settings
+++++++++++++++

Output directory
    The directory in which the video files are saved. Variables such as ``%APPDATA%`` are expanded (see :ref:`RefPathVariables`). The directory is created automatically if it does not exist.

    **Default:** *%APPDATA%/Recordings*

Save to computer-specific subdirectories
    If this option is enabled, the video files of each computer are saved in a subdirectory of the output directory named after the computer.

    **Default:** *disabled*

Use fixed resolution
    Per default the videos are recorded in the screen resolution of the respective computer, limited to a width of 3840 pixels. If this option is enabled, all videos are scaled to the configured resolution (640×480 up to 3840×2160 pixels). With :guilabel:`Keep aspect ratio` enabled only the configured width is used and the height is calculated based on the aspect ratio of the screen.

    **Default:** *disabled / 640 x 480*

Use fixed framerate
    Per default the frame rate is derived from the :guilabel:`Thumbnail update interval` of Veyon Master (see :ref:`RefMaster`), i.e. one frame per second with the default interval of 1000 ms. If this option is enabled, the configured frame rate (1–10 frames per second) is used instead.

    **Default:** *disabled / 1 frame per second*

Encoding settings
+++++++++++++++++

Format
    The container format of the video files:

    * :guilabel:`Standard MP4` (file extension ``.mp4``, default) – supported by almost all video players.
    * :guilabel:`Fragmented MP4` (``.mp4``) – the file is written in small fragments, so the recording remains playable up to the last written fragment if Veyon Master or the computer is terminated unexpectedly.
    * :guilabel:`Matroska (MKV)` (``.mkv``)
    * :guilabel:`MPEG-TS` (``.ts``)

    **Default:** *Standard MP4*

Encoder
    The H.264 encoder to use. With :guilabel:`auto` the default H.264 encoder of FFmpeg is used. Alternatively :guilabel:`x264` can be selected explicitly. On Windows the :guilabel:`Media Foundation H.264` encoder of the operating system is available as well.

    **Default:** *auto*

H.264 profile
    The H.264 profile of the videos (:guilabel:`baseline`, :guilabel:`main` or :guilabel:`high`). Lower profiles may be required for older playback devices.

    **Default:** *high*

x264 preset
    The preset controls the trade-off between encoding speed and compression efficiency (:guilabel:`ultrafast` up to :guilabel:`veryslow`). Slower presets result in smaller files at the same quality but increase the CPU load of the teacher computer.

    **Default:** *fast*

Bitrate
    The target bitrate of each video (100–4000 kbps).

    **Default:** *1000 kbps*

Keyframe interval
    The maximum time between two keyframes (1–60 seconds). Shorter intervals allow faster seeking in the videos but increase the file size.

    **Default:** *10 seconds*

Other settings
++++++++++++++

Notify users when their screen is recorded
    If this option is enabled, the users on the student computers are notified via a message of the Veyon tray icon when the recording of their screen starts and stops. Regardless of this option, an overlay on the Veyon tray icon indicates a running recording on the student computers.

    **Default:** *disabled*

The settings are stored in the ``ScreenRecorder`` section of the configuration, e.g. ``ScreenRecorder/OutputDirectory``, ``ScreenRecorder/FileFormat`` or ``ScreenRecorder/EncodingBitrate``.

Usage
-----

In Veyon Master select the computers to record and click the :guilabel:`Record` button. If no computers are selected, all computers are recorded. The :guilabel:`Screen recording` panel opens at the top of the main window and the recording starts. Only computers which are connected and whose screen content is available are recorded.

The :guilabel:`Screen recording` panel contains the following elements:

Start recording / Stop recording
    Starts the recording of all computers currently displayed or stops all running recordings. While the recordings are being started or finished, a progress bar is shown.

Recording duration
    Shows the duration of the running recording and of the finished recording.

Open folder with recordings
    Opens the output directory in the file manager.

Close
    Closes the panel. This is not possible while recordings are running.

The video files are named ``VeyonScreenRecording_<DATE>_<TIME>_<USER>_<COMPUTER>.<EXTENSION>``, e.g. ``VeyonScreenRecording_20261127_101500_alice_pc01.mp4``. User and computer names are converted to lower case and characters other than letters, digits and dots are removed.

The frames are timestamped based on the real time. If no new screen content is available, the previous frame simply lasts longer. Starting with Veyon Add-ons 4.11.6 the playback duration of a video therefore matches the actual recording duration.

All recordings are stopped when Veyon Master is closed or the computer list is reloaded. In the latter case a message box informs about the stopped recording, which then has to be started again if required.

Demo mode
---------

Without a valid license, the screens can be recorded in demo mode for a fixed time of 5 minutes. Afterwards the recordings are stopped automatically.

With a valid license, the recording can only be started if the number of computers displayed in Veyon Master does not exceed the number of computers covered by the license. See :ref:`Licensing` for details.

Troubleshooting
---------------

Recording does not start for a computer
    Make sure the computer is connected and its screen is displayed in Veyon Master. If the log file of Veyon Master contains the message ``can't record … since no encoder is available``, the selected encoder is not available on this computer. Change the :guilabel:`Encoder` setting to :guilabel:`auto` or :guilabel:`x264`.

No video files are created
    Check whether the output directory can be created and written by the user running Veyon Master. Otherwise the log file contains the message ``failed to create directory for screen recordings``.

Video files can't be played
    If Veyon Master has been terminated unexpectedly, files in the :guilabel:`Standard MP4` format may be incomplete and unplayable. Use :guilabel:`Fragmented MP4`, :guilabel:`Matroska (MKV)` or :guilabel:`MPEG-TS` to make recordings more robust.

Limitations
-----------

* The recordings contain the screen content as displayed in the monitoring view, i.e. image quality and update rate depend on the settings of Veyon Master and the network connection. Audio is not recorded.
* The frame rate is limited to 10 frames per second.
* The recordings are created on the teacher computer and increase its CPU load with every recorded computer.
