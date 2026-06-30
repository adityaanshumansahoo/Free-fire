import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { apiGet, apiPost, apiPut, apiPatch, apiDelete, apiUpload } from '../utils/api';
import { useAuth } from './AuthContext';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const { user } = useAuth();

  const [tournaments, setTournaments] = useState([]);
  const [squads, setSquads] = useState([]);
  const [payments, setPayments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [results, setResults] = useState([]);
  const [rules, setRules] = useState({});
  const [banners, setBanners] = useState({});
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);

  // ==========================================
  // INITIAL LOAD
  // ==========================================
  const loadPublicData = useCallback(async () => {
    try {
      const [tournamentsData, rulesData, bannersData, settingsData] = await Promise.all([
        apiGet('/tournaments'),
        apiGet('/rules'),
        apiGet('/banners'),
        apiGet('/settings'),
      ]);
      setTournaments(tournamentsData);
      setRules(rulesData);
      setBanners(bannersData);
      setSettings(settingsData);
    } catch (err) {
      console.error('Failed to load public data:', err.message);
    }
  }, []);

  const loadPrivateData = useCallback(async () => {
    if (!user) {
      setSquads([]);
      setPayments([]);
      setNotifications([]);
      setResults([]);
      return;
    }
    try {
      const [squadsData, paymentsData, notificationsData, resultsData] = await Promise.all([
        apiGet('/squads'),
        apiGet('/payments'),
        apiGet('/notifications'),
        apiGet('/results'),
      ]);
      setSquads(squadsData);
      setPayments(paymentsData);
      setNotifications(notificationsData);
      setResults(resultsData);
    } catch (err) {
      console.error('Failed to load private data:', err.message);
    }
  }, [user]);

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      await loadPublicData();
      await loadPrivateData();
      setLoading(false);
    };
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  // ==========================================
  // SQUAD ACTIONS
  // ==========================================
  const createSquad = async (squadData) => {
    const newSquad = await apiPost('/squads', squadData);
    setSquads((prev) => [newSquad, ...prev]);
    return newSquad;
  };

  const updateSquad = async (squadId, squadData) => {
    const updated = await apiPut(`/squads/${squadId}`, squadData);
    setSquads((prev) => prev.map((s) => (s.id === squadId ? updated : s)));
    return updated;
  };

  const deleteSquad = async (squadId) => {
    await apiDelete(`/squads/${squadId}`);
    setSquads((prev) => prev.filter((s) => s.id !== squadId));
  };

  // ==========================================
  // TOURNAMENT ACTIONS
  // ==========================================
  const createTournament = async (tData) => {
    const newTournament = await apiPost('/tournaments', tData);
    setTournaments((prev) => [newTournament, ...prev]);
    return newTournament;
  };

  const updateTournament = async (tId, tData) => {
    const updated = await apiPut(`/tournaments/${tId}`, tData);
    setTournaments((prev) => prev.map((t) => (t.id === tId ? updated : t)));
    return updated;
  };

  // Quick match status update (upcoming / live / completed / cancelled)
  const updateTournamentStatus = async (tId, status) => {
    const updated = await apiPatch(`/tournaments/${tId}/status`, { status });
    setTournaments((prev) => prev.map((t) => (t.id === tId ? updated : t)));
    return updated;
  };

  const deleteTournament = async (tId) => {
    await apiDelete(`/tournaments/${tId}`);
    setTournaments((prev) => prev.filter((t) => t.id !== tId));
  };

  // ==========================================
  // PAYMENT / JOIN ACTIONS
  // ==========================================
  const joinTournament = async (paymentData) => {
    const newPayment = await apiPost('/payments', paymentData);
    setPayments((prev) => [newPayment, ...prev]);
    return newPayment;
  };

  const approvePayment = async (paymentId) => {
    const updated = await apiPatch(`/payments/${paymentId}/approve`);
    setPayments((prev) => prev.map((p) => (p.id === paymentId ? updated : p)));
    return updated;
  };

  const rejectPayment = async (paymentId) => {
    const updated = await apiPatch(`/payments/${paymentId}/reject`);
    setPayments((prev) => prev.map((p) => (p.id === paymentId ? updated : p)));
    return updated;
  };

  // ==========================================
  // ROOM MANAGEMENT
  // ==========================================
  const updateRoomCredentials = async (tournamentId, roomId, roomPassword) => {
    const updated = await apiPatch(`/tournaments/${tournamentId}/room`, { roomId, roomPassword });
    setTournaments((prev) => prev.map((t) => (t.id === tournamentId ? updated : t)));
    return updated;
  };

  // ==========================================
  // RESULTS ACTIONS
  // ==========================================
  const publishResult = async (resData) => {
    const newResult = await apiPost('/results', resData);
    setResults((prev) => [newResult, ...prev]);
    return newResult;
  };

  const updateResult = async (resultId, resData) => {
    const updated = await apiPut(`/results/${resultId}`, resData);
    setResults((prev) => prev.map((r) => (r.id === resultId ? updated : r)));
    return updated;
  };

  const deleteResult = async (resultId) => {
    await apiDelete(`/results/${resultId}`);
    setResults((prev) => prev.filter((r) => r.id !== resultId));
  };

  // ==========================================
  // RULES & TEXT CONTENT MANAGEMENT
  // ==========================================
  const updateRules = async (updatedRules) => {
    const saved = await apiPut('/rules', updatedRules);
    setRules(saved);
    return saved;
  };

  // ==========================================
  // BANNERS MANAGEMENT
  // ==========================================
  const updateBanners = async (updatedBanners) => {
    const saved = await apiPut('/banners', updatedBanners);
    setBanners(saved);
    return saved;
  };

  // Upload a home screen video file
  const uploadHomeVideo = async (file) => {
    const formData = new FormData();
    formData.append('video', file);
    const saved = await apiUpload('/banners/video/upload', formData);
    setBanners(saved);
    return saved;
  };

  // Set home screen video via external URL (e.g. YouTube)
  const setHomeVideoUrl = async (url) => {
    const saved = await apiPut('/banners/video/url', { url });
    setBanners(saved);
    return saved;
  };

  const removeHomeVideo = async () => {
    const saved = await apiDelete('/banners/video');
    setBanners(saved);
    return saved;
  };

  // ==========================================
  // NOTIFICATIONS ACTIONS
  // ==========================================
  const sendComposedNotification = async (notifData) => {
    const created = await apiPost('/notifications/compose', notifData);
    if (Array.isArray(created)) {
      setNotifications((prev) => [...created, ...prev]);
    }
    return created;
  };

  const markAllNotificationsRead = async () => {
    await apiPatch('/notifications/read-all');
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markNotificationRead = async (notifId) => {
    const updated = await apiPatch(`/notifications/${notifId}/read`);
    setNotifications((prev) => prev.map((n) => (n.id === notifId ? updated : n)));
  };

  // ==========================================
  // BRANDING SETTINGS
  // ==========================================
  const updateSettings = async (updatedSettings) => {
    const saved = await apiPut('/settings', updatedSettings);
    setSettings(saved);
    return saved;
  };

  return (
    <DataContext.Provider
      value={{
        tournaments,
        squads,
        payments,
        notifications,
        results,
        rules,
        banners,
        settings,
        loading,
        createSquad,
        updateSquad,
        deleteSquad,
        createTournament,
        updateTournament,
        updateTournamentStatus,
        deleteTournament,
        joinTournament,
        approvePayment,
        rejectPayment,
        updateRoomCredentials,
        publishResult,
        updateResult,
        deleteResult,
        updateRules,
        updateBanners,
        uploadHomeVideo,
        setHomeVideoUrl,
        removeHomeVideo,
        sendComposedNotification,
        markAllNotificationsRead,
        markNotificationRead,
        updateSettings,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
