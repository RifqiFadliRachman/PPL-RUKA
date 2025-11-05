import {
  createDestination,
  uploadDestinationImage,
} from "../Services/Destination/DestinationService";

export const validateDestinationForm = (formData) => {
  const requiredFields = [
    "name",
    "address",
    "opening_time",
    "closing_time",
    "ticket_price",
    "estimated_duration",
    "latitude",
    "longitude",
  ];

  return !requiredFields.some((field) => !String(formData[field] || "").trim());
};

const formatDestinationPayload = (formData) => {
  const activeDays = Object.keys(formData.days).filter(
    (day) => formData.days[day]
  );

  const cleanPriceForBackend = (price) => {
    if (!price) return "0";

    let priceString = String(price);

    if (
      priceString.includes(".") &&
      parseInt(priceString.split(".")[1], 10) === 0
    ) {
      return priceString.split(".")[0];
    }

    return priceString.replace(/[^0-9]/g, "");
  };

  return {
    name: formData.name,
    description: formData.description,
    address: formData.address,
    latitude: formData.latitude,
    longitude: formData.longitude,
    opening_time: formData.opening_time,
    closing_time: formData.closing_time,
    open_days: activeDays,
    ticket_price: cleanPriceForBackend(formData.ticket_price),
    estimated_duration: formData.estimated_duration,
  };
};

export const prepareDestinationData = formatDestinationPayload;

export const submitCreateDestination = async (formData, images) => {
  const payload = formatDestinationPayload(formData);
  const response = await createDestination(payload);

  if (response.data.success && images.length > 0) {
    const newDestinationId = response.data.data.destination.id;

    const uploadPromises = images.map((imageFile) =>
      uploadDestinationImage(newDestinationId, imageFile)
    );

    await Promise.all(uploadPromises);
  }

  return response;
};
