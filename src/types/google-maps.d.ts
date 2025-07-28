declare global {
  interface Window {
    google: typeof google;
  }
}

declare namespace google.maps {
  class Map {
    constructor(element: HTMLElement, options?: MapOptions);
    setCenter(latLng: LatLng | LatLngLiteral): void;
    setZoom(zoom: number): void;
    panTo(latLng: LatLng | LatLngLiteral): void;
    fitBounds(bounds: LatLngBounds): void;
  }

  class Marker {
    constructor(options?: MarkerOptions);
    setPosition(latLng: LatLng | LatLngLiteral): void;
    setMap(map: Map | null): void;
    setIcon(icon: Icon | string | null): void;
    getPosition(): LatLng | null;
    addListener(eventName: string, handler: () => void): void;
  }

  class LatLng {
    constructor(lat: number, lng: number);
  }

  class LatLngBounds {
    constructor();
    extend(latLng: LatLng): void;
  }

  class Point {
    constructor(x: number, y: number);
  }

  class Size {
    constructor(width: number, height: number);
  }

  interface MapOptions {
    center?: LatLng | LatLngLiteral;
    zoom?: number;
    mapTypeControl?: boolean;
    streetViewControl?: boolean;
    fullscreenControl?: boolean;
    zoomControl?: boolean;
    styles?: MapTypeStyle[];
  }

  interface MarkerOptions {
    position?: LatLng | LatLngLiteral;
    map?: Map | null;
    title?: string;
    animation?: Animation;
    icon?: Icon | string | null;
    zIndex?: number;
  }

  interface LatLngLiteral {
    lat: number;
    lng: number;
  }

  interface Icon {
    url: string;
    scaledSize?: Size;
    origin?: Point;
    anchor?: Point;
  }

  interface MapTypeStyle {
    featureType?: string;
    elementType?: string;
    stylers?: { [key: string]: string | number | boolean }[];
  }

  enum Animation {
    DROP,
    BOUNCE
  }
}
