const { spawn } = require("child_process");
const rumbleService = require("./rumbleService");

let ffmpegProcess = null;

exports.startStreaming = () => {

    if (ffmpegProcess) {
        return {
            success: false,
            message: "Stream is already running."
        };
    }

    const connection = rumbleService.getConnection();

    if (!connection.rtmpUrl || !connection.streamKey) {
        throw new Error("Please connect Rumble first.");
    }

    const outputUrl = `${connection.rtmpUrl}/${connection.streamKey}`;

    console.log("Starting stream...");
    console.log("Output:", outputUrl);

    ffmpegProcess = spawn("ffmpeg", [
        "-re",
        "-stream_loop", "-1",
        "-i", "uploads/avatar.mp4",

        "-c:v", "libx264",
        "-preset", "veryfast",
        "-pix_fmt", "yuv420p",

        "-c:a", "aac",
        "-ar", "44100",
        "-b:a", "128k",

        "-f", "flv",
        outputUrl
    ]);

    ffmpegProcess.stdout.on("data", (data) => {
        console.log(data.toString());
    });

    ffmpegProcess.stderr.on("data", (data) => {
        console.log(data.toString());
    });

    ffmpegProcess.on("close", (code) => {
        console.log(`FFmpeg exited with code ${code}`);
        ffmpegProcess = null;
        rumbleService.setStreamingStatus(false);
    });

    rumbleService.setStreamingStatus(true);

    return {
        success: true,
        message: "Streaming Started"
    };
};

exports.stopStreaming = () => {

    if (ffmpegProcess) {
        ffmpegProcess.kill("SIGINT");
        ffmpegProcess = null;
    }

    rumbleService.setStreamingStatus(false);

    return {
        success: true,
        message: "Streaming Stopped"
    };
};