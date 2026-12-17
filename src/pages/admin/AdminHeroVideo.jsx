import { useEffect, useRef, useState } from "react";
import {
  Video,
  Upload,
  Pencil,
  Trash2,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import {
  getHeroVideo,
  uploadHeroVideo,
  updateHeroVideo,
  deleteHeroVideo,
  resolveMediaUrl,
} from "../../lib/api";
import "./AdminHeroVideo.css";

const DEFAULT_HERO_VIDEO = "/Feature_3_720p.mp4";

const formatBytes = (bytes) => {
  if (!bytes) return "";
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(2)} MB`;
};

export default function AdminHeroVideo() {
  const [videoData, setVideoData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [title, setTitle] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const [status, setStatus] = useState({ type: "", message: "" });
  const fileInputRef = useRef(null);

  const fetchCurrentVideo = async () => {
    setLoading(true);
    try {
      const video = await getHeroVideo();
      setVideoData(video);
      setTitle(video?.title || "Home Hero Video");
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Could not load hero video details",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentVideo();
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("video/")) {
      setStatus({
        type: "error",
        message: "Please select a valid video file (MP4, WebM, MOV, OGG).",
      });
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setStatus({ type: "", message: "" });
  };

  const clearSelectedFile = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleUploadOrUpdate = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (!videoData && !selectedFile) {
      setStatus({
        type: "error",
        message: "Please choose a video file to upload.",
      });
      return;
    }

    const formData = new FormData();
    formData.append("title", title.trim() || "Home Hero Video");
    if (selectedFile) {
      formData.append("video", selectedFile);
    }

    setSaving(true);
    try {
      const response =
        videoData && isEditing
          ? await updateHeroVideo(formData)
          : await uploadHeroVideo(formData);

      setVideoData(response.video);
      setTitle(response.video?.title || "Home Hero Video");
      setIsEditing(false);
      clearSelectedFile();
      setStatus({
        type: "success",
        message: response.message || "Hero video saved successfully!",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to save hero video",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!videoData) return;
    if (
      !window.confirm(
        "Delete the uploaded hero video? Home page will revert to the default video."
      )
    ) {
      return;
    }

    setDeleting(true);
    setStatus({ type: "", message: "" });
    try {
      const response = await deleteHeroVideo();
      setVideoData(null);
      setTitle("Home Hero Video");
      setIsEditing(false);
      clearSelectedFile();
      setStatus({
        type: "success",
        message:
          response.message || "Hero video deleted. Reverted to default video.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to delete hero video",
      });
    } finally {
      setDeleting(false);
    }
  };

  const activePreviewSrc =
    previewUrl ||
    (videoData?.url ? resolveMediaUrl(videoData.url) : DEFAULT_HERO_VIDEO);

  return (
    <section className="admin-hero-video-page">
      <div className="admin-hero-video-header">
        <div>
          <span className="admin-hero-video-kicker">
            <Video size={14} /> HERO VIDEO MANAGEMENT
          </span>
          <h1>Home Page Hero Video</h1>
          <p>
            Upload, edit, replace, or delete the video shown in the Home page
            hero section.
          </p>
        </div>
      </div>

      {status.message && (
        <div className={`admin-hero-video-alert ${status.type}`}>
          {status.type === "success" ? (
            <CheckCircle2 size={16} />
          ) : (
            <AlertCircle size={16} />
          )}
          <span>{status.message}</span>
        </div>
      )}

      <div className="admin-hero-video-grid">
        <div className="admin-hero-video-preview-card">
          <div className="admin-hero-video-card-top">
            <div>
              <span
                className={`admin-hero-video-badge ${
                  previewUrl
                    ? "pending"
                    : videoData
                      ? "custom"
                      : "default"
                }`}
              >
                {previewUrl
                  ? "NEW FILE SELECTED"
                  : videoData
                    ? "CUSTOM UPLOADED"
                    : "DEFAULT VIDEO"}
              </span>
              <h2>{videoData?.title || "Default Hero Video"}</h2>
            </div>

            <div className="admin-hero-video-actions">
              {videoData && (
                <>
                  <button
                    type="button"
                    className="admin-hero-edit-btn"
                    onClick={() => {
                      setIsEditing((prev) => !prev);
                      setStatus({ type: "", message: "" });
                    }}
                  >
                    <Pencil size={14} />
                    {isEditing ? "Cancel Edit" : "Edit"}
                  </button>

                  <button
                    type="button"
                    className="admin-hero-delete-btn"
                    onClick={handleDelete}
                    disabled={deleting}
                  >
                    <Trash2 size={14} />
                    {deleting ? "Deleting..." : "Delete"}
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="admin-hero-video-player-wrap">
            {loading ? (
              <div className="admin-hero-video-loading">
                Loading current hero video...
              </div>
            ) : (
              <video
                key={activePreviewSrc}
                src={activePreviewSrc}
                controls
                muted
                loop
                playsInline
              />
            )}
          </div>

          <div className="admin-hero-video-meta">
            <span>
              File:{" "}
              <strong>
                {selectedFile?.name ||
                  videoData?.originalName ||
                  "Feature_3_720p.mp4"}
              </strong>
            </span>
            {(selectedFile?.size || videoData?.size) > 0 && (
              <span>
                Size:{" "}
                <strong>
                  {formatBytes(selectedFile?.size || videoData?.size)}
                </strong>
              </span>
            )}
          </div>
        </div>

        <form className="admin-hero-video-form" onSubmit={handleUploadOrUpdate}>
          <h2>
            {isEditing
              ? "Edit / Update Hero Video"
              : videoData
                ? "Replace Hero Video"
                : "Upload New Hero Video"}
          </h2>
          <p className="admin-hero-video-form-sub">
            {isEditing
              ? "Update the title or upload a new video file to replace the current one."
              : "Choose an MP4, WebM, or MOV video file to display on the Home page."}
          </p>

          <label className="admin-hero-field">
            <span>Video Title</span>
            <input
              type="text"
              placeholder="e.g. Seedance AI Studio Demo"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>

          <label className="admin-hero-upload-box">
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              onChange={handleFileChange}
            />
            <div className="admin-hero-upload-icon">
              <Upload size={22} />
            </div>
            <strong>
              {selectedFile
                ? selectedFile.name
                : "Click to choose a video file"}
            </strong>
            <span>MP4, WebM, MOV up to 150 MB</span>
          </label>

          {selectedFile && (
            <button
              type="button"
              className="admin-hero-clear-btn"
              onClick={clearSelectedFile}
            >
              <RefreshCw size={14} /> Clear Selected File
            </button>
          )}

          <button
            type="submit"
            className="admin-hero-submit-btn"
            disabled={saving}
          >
            <Upload size={16} />
            {saving
              ? "Saving..."
              : isEditing
                ? "Save Changes"
                : videoData
                  ? "Update Hero Video"
                  : "Upload Hero Video"}
          </button>
        </form>
      </div>
    </section>
  );
}

