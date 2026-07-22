const rumbleConfig = require("../config/rumbleConfig");

exports.saveConnection = (rtmpUrl, streamKey) => {

    rumbleConfig.rtmpUrl = rtmpUrl;
    rumbleConfig.streamKey = streamKey;

    return {
        success: true,
        message: "Rumble Connected Successfully"
    };
};

exports.getConnection = () => {

    return {
        rtmpUrl: rumbleConfig.rtmpUrl,
        streamKey: rumbleConfig.streamKey
    };
};

exports.setStreamingStatus = (status) => {

    rumbleConfig.isStreaming = status;
};

exports.getStreamingStatus = () => {

    return rumbleConfig.isStreaming;
};