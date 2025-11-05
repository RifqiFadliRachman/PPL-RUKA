import React from "react";
import Section from "../../Elements/Layout/Section";
import Container from "../../Elements/Layout/Container";
import TourCard from "./TourCard";
import Pagination from "./Pagination";
import SearchBar from "./SearchBar";
import SortSelect from "./SortSelect";

const TourPackagesSection = ({
  tourPackages = [],
  meta,
  loading,
  searchTerm = "",
  onSearchChange = () => {},
  sortBy = "",
  onSortChange = () => {},
  onBookClick = () => {},
  onShareClick = () => {},
  currentPage = 1,
  onPageChange = () => {},
  className = "",
  ...props
}) => {
  return (
    <Section
      className={`py-20 px-6 ${className}`}
      style={{ backgroundColor: "#ffffff" }}
      {...props}
    >
      <Container className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-4 justify-end mb-10">
          <div className="max-w-md">
            <SearchBar
              value={searchTerm}
              onChange={onSearchChange}
              placeholder="Cari paket wisata..."
            />
          </div>
          <div className="w-48">
            <SortSelect value={sortBy} onChange={onSortChange} />
          </div>
        </div>

        {loading ? (
          <div className="text-center text-gray-500 py-10">
            Memuat paket wisata...
          </div>
        ) : tourPackages.length > 0 ? (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
              {tourPackages.map((pkg) => (
                <TourCard
                  key={pkg.id}
                  tour={pkg}
                  onBookClick={onBookClick}
                  onShareClick={onShareClick}
                />
              ))}
            </div>
            {meta && meta.last_page > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={meta.last_page}
                onPageChange={onPageChange}
              />
            )}
          </>
        ) : (
          <div className="text-center text-gray-500 py-10 col-span-full">
            Tidak ada paket wisata yang ditemukan.
          </div>
        )}
      </Container>
    </Section>
  );
};

export default TourPackagesSection;
