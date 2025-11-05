import React from "react";
import Section from "../../Elements/Layout/Section";
import Container from "../../Elements/Layout/Container";
import DestinationCard from "./DestinationCard";
import Pagination from "../Tour/Pagination";
import SearchBar from "../Tour/SearchBar";
import DestinationSortSelect from "./DestinationSortSelect";

const DestinationsSection = ({
  destinations = [],
  meta,
  loading,
  searchTerm = "",
  onSearchChange = () => {},
  sortBy = "",
  onSortChange = () => {},
  onCardClick = () => {},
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
              placeholder="Cari destinasi wisata..."
            />
          </div>
          <div className="w-48">
            <DestinationSortSelect value={sortBy} onChange={onSortChange} />
          </div>
        </div>

        {loading ? (
          <div className="text-center text-gray-500 py-10">
            Memuat destinasi...
          </div>
        ) : destinations.length > 0 ? (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
              {destinations.map((dest) => (
                <DestinationCard
                  key={dest.id}
                  destination={dest}
                  onCardClick={onCardClick}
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
            Tidak ada destinasi yang ditemukan.
          </div>
        )}
      </Container>
    </Section>
  );
};

export default DestinationsSection;
