interface AddressComponent {
  long_name: string;
  short_name: string;
  types: string[];
}

interface AddressResult {
  formatted_address: string;
  address_components: AddressComponent[];
}

const extractAddressComponent = (components: AddressComponent[], type: string): string => {
  const component = components.find((c) => c.types.includes(type));
  return component ? component.long_name : '';
};

export const formatAddress = (result: AddressResult) => {
  return {
    street_number: extractAddressComponent(result.address_components, 'street_number'),
    route: extractAddressComponent(result.address_components, 'route'),
    city: extractAddressComponent(result.address_components, 'locality'),
    state: extractAddressComponent(result.address_components, 'administrative_area_level_1'),
    country: extractAddressComponent(result.address_components, 'country'),
    zip: extractAddressComponent(result.address_components, 'postal_code')
  };
};
