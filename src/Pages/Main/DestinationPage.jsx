import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import Navbar from "../../Components/Fragments/Common/Navbar";
import HeroSection from "../../Components/Fragments/Destination/HeroSection";
import DestinationsSection from "../../Components/Fragments/Destination/DestinationsSection";
import ModalShare from "../../Components/Fragments/Modal/ModalShare";
import LoadingGenerate from "../../Components/Elements/Common/LoadingGenerate";
import { useDestination } from "../../Hooks/Destination/useDestination";

const DestinationPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const navigate = useNavigate();

  const { destinations, meta, loading, fetchDestinations } = useDestination();

  useEffect(() => {
    const handler = setTimeout(() => {
      const params = {
        page: currentPage,
        limit: 9,
        status: "publish",
      };

      if (searchTerm.trim()) {
        params.search = searchTerm.trim();
      }

      // --- LOGIKA SORTIR DIPERBAIKI DI SINI ---
      if (sortBy) {
        // Memecah nilai seperti "ticket_price_asc" menjadi ["ticket_price", "asc"]
        const parts = sortBy.split("_");
        const order = parts.pop(); // Mengambil bagian terakhir ('asc' atau 'desc')
        const sortField = parts.join("_"); // Menggabungkan sisanya ('ticket_price')

        // Menambahkan parameter yang kemungkinan besar benar untuk API
        params.sort = sortField;
        params.order = order;
      }
      // --- AKHIR PERBAIKAN ---

      fetchDestinations(params);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [currentPage, searchTerm, sortBy, fetchDestinations]);

  const handleCardClick = (destinationId) => {
    navigate(`/destination/${destinationId}`);
  };

  const handleShareClick = (destination) => {
    setSelectedDestination(destination);
    setShowShareModal(true);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-white">
      <LoadingGenerate isOpen={loading} message="Memuat destinasi..." />
      <Navbar />
      <HeroSection />
      <DestinationsSection
        destinations={destinations}
        meta={meta}
        loading={loading}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        sortBy={sortBy}
        onSortChange={handleSortChange}
        onCardClick={handleCardClick}
        onShareClick={handleShareClick}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />
      {showShareModal && selectedDestination && (
        <ModalShare
          isOpen={showShareModal}
          onClose={() => setShowShareModal(false)}
          tour={selectedDestination}
        />
      )}
    </div>
  );
};

export default DestinationPage;
