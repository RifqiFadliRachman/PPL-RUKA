import React from "react";
import Section from "../../Elements/Layout/Section";
import Container from "../../Elements/Layout/Container";
import Heading from "../../Elements/Text/Heading";
import Paragraph from "../../Elements/Text/Paragraph";

const HeroSection = ({ className = "", ...props }) => {
  return (
    <Section
      className={`pt-32 pb-20 px-6 relative ${className}`}
      style={{ backgroundColor: "#ffffff" }}
      {...props}
    >
      <Container className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-start gap-8 mb-16">
          <div className="space-y-2 flex-1">
            <Heading
              level={2}
              className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight"
            >
              Explore Every Corner
            </Heading>
            <Heading
              level={2}
              className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight"
            >
              of{" "}
              <span
                className="px-4 py-2 rounded-lg"
                style={{ backgroundColor: "#FFFEEC", color: "#000" }}
              >
                Sudut Bandung!
              </span>
            </Heading>
          </div>
          <div className="text-right flex-1">
            <Paragraph className="text-lg text-gray-700 max-w-2xl mb-4">
              Find amazing destinations that will become the main characters in
              your travel story.
            </Paragraph>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default HeroSection;
