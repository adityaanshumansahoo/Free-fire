import React, { useState, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import Input from '../../components/Input';
import Textarea from '../../components/Textarea';
import FileUpload from '../../components/FileUpload';
import Button from '../../components/Button';
import { Save, Settings as SettingsIcon, Globe, Shield, MessageSquare, CreditCard } from 'lucide-react';
import { toast } from 'react-toastify';

export const Settings = () => {
  const { settings, updateSettings } = useData();

  const [logo, setLogo] = useState('');
  const [name, setName] = useState('');
  const [footerText, setFooterText] = useState('');
  const [telegram, setTelegram] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [youtube, setYoutube] = useState('');
  const [instagram, setInstagram] = useState('');
  const [privacyPolicy, setPrivacyPolicy] = useState('');
  const [termsOfService, setTermsOfService] = useState('');
  const [aboutText, setAboutText] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [upiId, setUpiId] = useState('');
  const [qrCode, setQrCode] = useState('');

  useEffect(() => {
    if (settings) {
      setLogo(settings.logo || '');
      setName(settings.name || '');
      setFooterText(settings.footerText || '');
      setTelegram(settings.socialLinks?.telegram || '');
      setWhatsapp(settings.socialLinks?.whatsapp || '');
      setYoutube(settings.socialLinks?.youtube || '');
      setInstagram(settings.socialLinks?.instagram || '');
      setPrivacyPolicy(settings.privacyPolicy || '');
      setTermsOfService(settings.termsOfService || '');
      setAboutText(settings.aboutText || '');
      setContactEmail(settings.contactEmail || '');
      setContactPhone(settings.contactPhone || '');
      setUpiId(settings.upiId || '');
      setQrCode(settings.qrCode || '');
    }
  }, [settings]);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSettings({
      logo,
      name,
      footerText,
      socialLinks: {
        telegram,
        whatsapp,
        youtube,
        instagram
      },
      privacyPolicy,
      termsOfService,
      aboutText,
      contactEmail,
      contactPhone,
      upiId,
      qrCode
    });

    toast.success('Platform settings updated successfully! ⚙️');
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-lg font-black uppercase text-white tracking-wide">
          Branding & Gateway Customization
        </h2>
        <p className="text-xs text-gaming-gray uppercase tracking-wider">
          Customize website logos, platform policies, payment UPI gateways, and support details
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Core Branding */}
        <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-white border-b border-white/5 pb-3 flex items-center gap-1.5">
            <Globe size={14} className="text-gaming-neonPurple" />
            General Branding Details
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Website Logo Text"
              value={logo}
              onChange={(e) => setLogo(e.target.value)}
              required
            />
            <Input
              label="Platform Branding Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <div className="col-span-2">
              <Input
                label="Footer Copy"
                value={footerText}
                onChange={(e) => setFooterText(e.target.value)}
                required
              />
            </div>
            <div className="col-span-2">
              <Textarea
                label="About Platform Summary"
                value={aboutText}
                onChange={(e) => setAboutText(e.target.value)}
                rows={3}
                required
              />
            </div>
          </div>
        </div>

        {/* Payment Gateways */}
        <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-white border-b border-white/5 pb-3 flex items-center gap-1.5">
            <CreditCard size={14} className="text-gaming-neonCyan" />
            UPI Gateway Specification
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <Input
                label="Gateway Merchant UPI ID"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                required
              />
            </div>
            
            <div className="col-span-2">
              <FileUpload
                label="QR Scan Image Code"
                value={qrCode}
                onChange={setQrCode}
              />
            </div>
          </div>
        </div>

        {/* Contact and Social Links */}
        <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-white border-b border-white/5 pb-3 flex items-center gap-1.5">
            <MessageSquare size={14} className="text-gaming-gold" />
            Social References & Support
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Support Email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              required
            />
            <Input
              label="Support Contact Number"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              required
            />
            <Input
              label="WhatsApp Link URL"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
            />
            <Input
              label="Telegram Link URL"
              value={telegram}
              onChange={(e) => setTelegram(e.target.value)}
            />
            <Input
              label="YouTube Channel URL"
              value={youtube}
              onChange={(e) => setYoutube(e.target.value)}
            />
            <Input
              label="Instagram Link URL"
              value={instagram}
              onChange={(e) => setInstagram(e.target.value)}
            />
          </div>
        </div>

        {/* Policies */}
        <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-white border-b border-white/5 pb-3 flex items-center gap-1.5">
            <Shield size={14} className="text-red-400" />
            Policies & Terms
          </h3>

          <div className="space-y-4">
            <Textarea
              label="Terms of Service"
              value={termsOfService}
              onChange={(e) => setTermsOfService(e.target.value)}
              rows={4}
              required
            />
            <Textarea
              label="Privacy Policy"
              value={privacyPolicy}
              onChange={(e) => setPrivacyPolicy(e.target.value)}
              rows={4}
              required
            />
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end pt-2 border-t border-white/5">
          <Button
            type="submit"
            variant="primary"
            className="gap-1.5 animate-pulse"
          >
            <Save size={16} />
            Save Settings
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Settings;
