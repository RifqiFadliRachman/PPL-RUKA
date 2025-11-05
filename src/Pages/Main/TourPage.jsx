import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import Navbar from "../../Components/Fragments/Common/Navbar";
import HeroSection from "../../Components/Fragments/Tour/HeroSection";
import TourPackagesSection from "../../Components/Fragments/Tour/TourPackagesSection";
import ModalShare from "../../Components/Fragments/Modal/ModalShare";
import LoadingGenerate from "../../Components/Elements/Common/LoadingGenerate";
import { useTourPackages } from "../../Hooks/TourPackage/useTourPackages";

const TourPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedTour, setSelectedTour] = useState(null);
  const navigate = useNavigate();

  const {
    packages: tourPackages,
    meta,
    loading,
    fetchTourPackages,
  } = useTourPackages();

  useEffect(() => {
    const handler = setTimeout(() => {
      const params = {
        page: currentPage,
        limit: 9,
        status: "publish",
      };

      if (searchTerm.trim()) {
        params.q = searchTerm.trim();
      }

      if (sortBy) {
        params.sort_by = sortBy;
      }

      fetchTourPackages(params);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [currentPage, searchTerm, sortBy, fetchTourPackages]);

  const handleBookClick = (tourId) => {
    navigate(`/tour/${tourId}`);
  };

  const handleShareClick = (tour) => {
    setSelectedTour(tour);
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
      <LoadingGenerate isOpen={loading} message="Memuat paket wisata..." />
      <Navbar />
      <HeroSection />
      <TourPackagesSection
        tourPackages={tourPackages}
        meta={meta}
        loading={loading}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        sortBy={sortBy}
        onSortChange={handleSortChange}
        onBookClick={handleBookClick}
        onShareClick={handleShareClick}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />
      {showShareModal && selectedTour && (
        <ModalShare
          isOpen={showShareModal}
          onClose={() => setShowShareModal(false)}
          tour={selectedTour}
        />
      )}
    </div>
  );
};

export default TourPage;
