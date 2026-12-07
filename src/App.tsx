import React, { useState, useEffect } from 'react';
import { ActiveTab, Place, VisitLog, Itinerary } from './types';
import { SEED_PLACES, INITIAL_VISIT_LOGS, INITIAL_BUCKET_LIST, INITIAL_ITINERARIES } from './data/seedPlaces';
import { getGeminiApiKey } from './services/geminiService';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DiscoverView } from './components/DiscoverView';
import { PassportView } from './components/PassportView';
import { BucketListView } from './components/BucketListView';
import { ItinerariesView } from './components/ItinerariesView';
import { PlaceDetailModal } from './components/PlaceDetailModal';
import { LogVisitModal } from './components/LogVisitModal';
import { PhotoScanModal } from './components/PhotoScanModal';
import { ShareCardModal } from './components/ShareCardModal';
import { AiSettingsModal } from './components/AiSettingsModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('discover');

  // Load state from localStorage with seed fallbacks
  const [places, setPlaces] = useState<Place[]>(() => {
    try {
      const saved = localStorage.getItem('waypoint_mvp_v2_places');
      if (saved) return JSON.parse(saved);
    } catch {}
    return SEED_PLACES;
  });

  const [visitLogs, setVisitLogs] = useState<VisitLog[]>(() => {
    try {
      const saved = localStorage.getItem('waypoint_mvp_v2_logs');
      if (saved) return JSON.parse(saved);
    } catch {}
    return INITIAL_VISIT_LOGS;
  });

  const [bucketList, setBucketList] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('waypoint_mvp_v2_bucket');
      if (saved) return JSON.parse(saved);
    } catch {}
    return INITIAL_BUCKET_LIST.map((b) => b.placeId);
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('waypoint_mvp_v2_favs');
      if (saved) return JSON.parse(saved);
    } catch {}
    return ['dest-rajmachi', 'dest-csmvs', 'dest-hampi'];
  });

  const [itineraries, setItineraries] = useState<Itinerary[]>(() => {
    try {
      const saved = localStorage.getItem('waypoint_mvp_v2_lists');
      if (saved) return JSON.parse(saved);
    } catch {}
    return INITIAL_ITINERARIES;
  });

  // Modal states
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [showLogModal, setShowLogModal] = useState(false);
  const [logModalPlace, setLogModalPlace] = useState<Place | null>(null);
  const [showScanModal, setShowScanModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showAiSettings, setShowAiSettings] = useState(false);
  const [hasApiKey, setHasApiKey] = useState<boolean>(!!getGeminiApiKey());

  // Save to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem('waypoint_mvp_v2_places', JSON.stringify(places));
      localStorage.setItem('waypoint_mvp_v2_logs', JSON.stringify(visitLogs));
      localStorage.setItem('waypoint_mvp_v2_bucket', JSON.stringify(bucketList));
      localStorage.setItem('waypoint_mvp_v2_favs', JSON.stringify(favorites));
      localStorage.setItem('waypoint_mvp_v2_lists', JSON.stringify(itineraries));
    } catch {}
  }, [places, visitLogs, bucketList, favorites, itineraries]);

  const handleToggleBucket = (placeId: string) => {
    if (bucketList.includes(placeId)) {
      setBucketList(bucketList.filter((id) => id !== placeId));
    } else {
      setBucketList([placeId, ...bucketList]);
    }
  };

  const handleToggleFavorite = (placeId: string) => {
    if (favorites.includes(placeId)) {
      setFavorites(favorites.filter((id) => id !== placeId));
    } else {
      setFavorites([placeId, ...favorites]);
    }
  };

  const handleToggleFavoriteLog = (logId: string) => {
    setVisitLogs(
      visitLogs.map((l) => (l.id === logId ? { ...l, favorite: !l.favorite } : l))
    );
  };

  const handleSaveVisit = (newLog: VisitLog) => {
    // If it's a new custom place, add to places catalog
    const existingPlace = places.find((p) => p.id === newLog.placeId);
    if (!existingPlace) {
      const newPlace: Place = {
        id: newLog.placeId,
        name: newLog.placeName,
        region: newLog.region,
        country: 'India',
        category: 'trek',
        difficulty: 'Moderate · 3h',
        duration: 'Half-Day · 3h',
        microExploration: true,
        bestMonths: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        seasonLabel: newLog.season,
        lat: 18.9,
        lng: 73.2,
        posterBg: 'from-emerald-950 via-teal-950 to-[#14181C]',
        ratingAvg: newLog.rating,
        ratingCount: 1,
        tagline: 'Custom logged expedition site.',
        description: newLog.comment,
        historicalNote: 'AI Auto-Enrichment: Added to regional index.',
        reviews: [
          {
            id: `rev-${Date.now()}`,
            author: 'Aarav Rao',
            rating: newLog.rating,
            date: newLog.date,
            comment: newLog.comment,
            tags: newLog.tags
          }
        ]
      };
      setPlaces([newPlace, ...places]);
    }

    setVisitLogs([newLog, ...visitLogs]);
    setBucketList(bucketList.filter((id) => id !== newLog.placeId));
  };

  const handleAddItinerary = (newItin: Itinerary) => {
    setItineraries([newItin, ...itineraries]);
  };

  const handleResetData = () => {
    setPlaces(SEED_PLACES);
    setVisitLogs(INITIAL_VISIT_LOGS);
    setBucketList(INITIAL_BUCKET_LIST.map((b) => b.placeId));
    setFavorites(['dest-rajmachi', 'dest-csmvs', 'dest-hampi']);
    setItineraries(INITIAL_ITINERARIES);
    try {
      localStorage.removeItem('waypoint_mvp_v2_places');
      localStorage.removeItem('waypoint_mvp_v2_logs');
      localStorage.removeItem('waypoint_mvp_v2_bucket');
      localStorage.removeItem('waypoint_mvp_v2_favs');
      localStorage.removeItem('waypoint_mvp_v2_lists');
    } catch {}
  };

  const handleImportScannedLogs = (newLogs: VisitLog[]) => {
    setVisitLogs([...newLogs, ...visitLogs]);
    const matchedPlaceIds = newLogs.map((l) => l.placeId);
    setBucketList(bucketList.filter((id) => !matchedPlaceIds.includes(id)));
  };

  const handleUpdatePlaceContext = (updatedPlace: Place) => {
    setPlaces(places.map((p) => (p.id === updatedPlace.id ? updatedPlace : p)));
    setSelectedPlace(updatedPlace);
  };

  return (
    <div className="min-h-screen bg-[#14181C] text-[#E2E8F0] flex flex-col font-sans selection:bg-[#FF8000] selection:text-[#14181C]">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenScanModal={() => setShowScanModal(true)}
        onOpenLogModal={() => {
          setLogModalPlace(null);
          setShowLogModal(true);
        }}
        onOpenAiSettings={() => setShowAiSettings(true)}
        bucketCount={bucketList.length}
        passportCount={visitLogs.length}
        hasApiKey={hasApiKey}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {activeTab === 'discover' && (
          <DiscoverView
            places={places}
            bucketList={bucketList}
            favorites={favorites}
            visitLogs={visitLogs}
            onToggleBucket={handleToggleBucket}
            onToggleFavorite={handleToggleFavorite}
            onSelectPlace={(p) => setSelectedPlace(p)}
            onOpenScanModal={() => setShowScanModal(true)}
            onOpenLogModalForPlace={(p) => {
              setLogModalPlace(p);
              setShowLogModal(true);
            }}
            onOpenShareModal={() => setShowShareModal(true)}
            onSwitchTab={setActiveTab}
          />
        )}

        {activeTab === 'passport' && (
          <PassportView
            visitLogs={visitLogs}
            places={places}
            onToggleFavorite={(id) => handleToggleFavoriteLog(id)}
            onSelectPlace={(p) => setSelectedPlace(p)}
            onOpenShareModal={() => setShowShareModal(true)}
            onOpenScanModal={() => setShowScanModal(true)}
            onOpenLogModal={() => {
              setLogModalPlace(null);
              setShowLogModal(true);
            }}
          />
        )}

        {activeTab === 'bucket' && (
          <BucketListView
            bucketList={bucketList}
            places={places}
            onToggleBucket={handleToggleBucket}
            onSelectPlace={(p) => setSelectedPlace(p)}
            onOpenLogModalForPlace={(p) => {
              setLogModalPlace(p);
              setShowLogModal(true);
            }}
            onSwitchTab={setActiveTab}
          />
        )}

        {activeTab === 'itineraries' && (
          <ItinerariesView
            itineraries={itineraries}
            places={places}
            onAddItinerary={handleAddItinerary}
            onSelectPlace={(p) => setSelectedPlace(p)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onResetData={handleResetData} />

      {/* Modals */}
      {selectedPlace && (
        <PlaceDetailModal
          place={selectedPlace}
          onClose={() => setSelectedPlace(null)}
          isBookmarked={bucketList.includes(selectedPlace.id)}
          isFavorite={favorites.includes(selectedPlace.id)}
          onToggleBucket={handleToggleBucket}
          onToggleFavorite={handleToggleFavorite}
          onOpenLogModalForPlace={(p) => {
            setSelectedPlace(null);
            setLogModalPlace(p);
            setShowLogModal(true);
          }}
          onUpdatePlaceContext={handleUpdatePlaceContext}
        />
      )}

      {showLogModal && (
        <LogVisitModal
          places={places}
          initialPlace={logModalPlace}
          onClose={() => {
            setShowLogModal(false);
            setLogModalPlace(null);
          }}
          onSaveVisit={handleSaveVisit}
        />
      )}

      {showScanModal && (
        <PhotoScanModal
          places={places}
          onClose={() => setShowScanModal(false)}
          onImportScannedLogs={handleImportScannedLogs}
        />
      )}

      {showShareModal && (
        <ShareCardModal
          visitLogs={visitLogs}
          places={places}
          onClose={() => setShowShareModal(false)}
        />
      )}

      {showAiSettings && (
        <AiSettingsModal
          onClose={() => setShowAiSettings(false)}
          onKeyUpdated={() => setHasApiKey(!!getGeminiApiKey())}
        />
      )}
    </div>
  );
}
