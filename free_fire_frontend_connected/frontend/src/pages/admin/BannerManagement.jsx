import React, { useState, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import FileUpload from '../../components/FileUpload';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { Save, Image as ImageIcon, Video, Link2, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';

export const BannerManagement = () => {
  const { banners, updateBanners, uploadHomeVideo, setHomeVideoUrl, removeHomeVideo } = useData();

  const [homeBanner, setHomeBanner] = useState('');
  const [tournamentBanner, setTournamentBanner] = useState('');
  const [popupBanner, setPopupBanner] = useState('');

  const [videoUrlInput, setVideoUrlInput] = useState('');
  const [videoFile, setVideoFile] = useState(null);
  const [videoSaving, setVideoSaving] = useState(false);

  useEffect(() => {
    if (banners) {
      setHomeBanner(banners.homeBanner || '');
      setTournamentBanner(banners.tournamentBanner || '');
      setPopupBanner(banners.popupBanner || '');
    }
  }, [banners]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateBanners({ homeBanner, tournamentBanner, popupBanner });
      toast.success('Website artwork banners successfully updated! 🖼️');
    } catch (err) {
      toast.error(err.message || 'Failed to save banners.');
    }
  };

  const handleVideoFileUpload = async () => {
    if (!videoFile) {
      toast.error('Choose a video file first.');
      return;
    }
    setVideoSaving(true);
    try {
      await uploadHomeVideo(videoFile);
      toast.success('Home screen video uploaded! 🎬');
      setVideoFile(null);
    } catch (err) {
      toast.error(err.message || 'Failed to upload video.');
    } finally {
      setVideoSaving(false);
    }
  };

  const handleVideoUrlSave = async () => {
    if (!videoUrlInput.trim()) {
      toast.error('Enter a video URL first.');
      return;
    }
    setVideoSaving(true);
    try {
      await setHomeVideoUrl(videoUrlInput.trim());
      toast.success('Home screen video URL saved! 🎬');
      setVideoUrlInput('');
    } catch (err) {
      toast.error(err.message || 'Failed to save video URL.');
    } finally {
      setVideoSaving(false);
    }
  };

  const handleRemoveVideo = async () => {
    if (!window.confirm('Remove the current home screen video?')) return;
    try {
      await removeHomeVideo();
      toast.success('Home screen video removed.');
    } catch (err) {
      toast.error(err.message || 'Failed to remove video.');
    }
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-lg font-black uppercase text-white tracking-wide">
          Banners & Slide Manager
        </h2>
        <p className="text-xs text-gaming-gray uppercase tracking-wider">
          Upload custom wallpaper art, tournament thumbnails, and event popup flyers
        </p>
      </div>

      {/* Home Screen Video */}
      <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
        <h3 className="text-xs font-black uppercase tracking-wider text-white border-b border-white/5 pb-3 flex items-center gap-1.5">
          <Video size={14} className="text-gaming-neonPurple" />
          Home Screen Video
        </h3>

        {banners?.homeVideo?.type && banners.homeVideo.type !== 'none' && (
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-wider text-gaming-gray">
              Current video ({banners.homeVideo.type === 'upload' ? 'Uploaded file' : 'External URL'})
            </p>
            {banners.homeVideo.type === 'upload' ? (
              <video
                src={banners.homeVideo.url}
                controls
                className="w-full max-h-64 rounded-md border border-white/10 bg-black"
              />
            ) : (
              <p className="text-xs text-gaming-neonCyan break-all">{banners.homeVideo.url}</p>
            )}
            <Button type="button" variant="secondary" onClick={handleRemoveVideo}>
              <Trash2 size={14} className="mr-1.5 inline" />
              Remove Video
            </Button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Upload video file */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gaming-gray">
              Upload Video File
            </label>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
              className="block w-full text-xs text-gaming-gray file:mr-3 file:py-2 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-gaming-neonPurple/20 file:text-gaming-neonPurple hover:file:bg-gaming-neonPurple/30"
            />
            <Button type="button" variant="primary" disabled={videoSaving} onClick={handleVideoFileUpload}>
              <Video size={14} className="mr-1.5 inline" />
              {videoSaving ? 'Uploading...' : 'Upload Video'}
            </Button>
          </div>

          {/* Or use an external URL */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gaming-gray">
              Or Paste Video URL
            </label>
            <Input
              placeholder="https://youtube.com/..."
              value={videoUrlInput}
              onChange={(e) => setVideoUrlInput(e.target.value)}
            />
            <Button type="button" variant="primary" disabled={videoSaving} onClick={handleVideoUrlSave}>
              <Link2 size={14} className="mr-1.5 inline" />
              {videoSaving ? 'Saving...' : 'Save URL'}
            </Button>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Home Banner */}
          <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-white border-b border-white/5 pb-3 flex items-center gap-1.5">
              <ImageIcon size={14} className="text-gaming-neonPurple" />
              Lobby Home Wallpaper
            </h3>
            
            <FileUpload
              value={homeBanner}
              onChange={setHomeBanner}
              label="Standard sizing 1200x400"
            />
          </div>

          {/* Tournament Banner */}
          <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-white border-b border-white/5 pb-3 flex items-center gap-1.5">
              <ImageIcon size={14} className="text-gaming-neonCyan" />
              Featured Tournament Background
            </h3>
            
            <FileUpload
              value={tournamentBanner}
              onChange={setTournamentBanner}
              label="Standard sizing 800x400"
            />
          </div>

          {/* Popup Banner */}
          <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4 md:col-span-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-white border-b border-white/5 pb-3 flex items-center gap-1.5">
              <ImageIcon size={14} className="text-gaming-gold" />
              Lobby Promotional Alert Modal Image
            </h3>
            
            <FileUpload
              value={popupBanner}
              onChange={setPopupBanner}
              label="Standard sizing 600x400"
            />
          </div>
        </div>

        {/* Save */}
        <div className="flex justify-end pt-2 border-t border-white/5">
          <Button
            type="submit"
            variant="primary"
          >
            Save Artwork
          </Button>
        </div>
      </form>
    </div>
  );
};

export default BannerManagement;
