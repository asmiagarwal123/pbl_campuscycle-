import { useEffect, useRef } from 'react';

const HYD_CENTER = { lat: 17.385, lng: 78.4867 };

// ngos: [{ id, name, lat, lng, title }]
const HyderabadNGOMap = ({ ngos }) => {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);

  // Load Google Maps script once and init map
  useEffect(() => {
    const initMap = () => {
      if (!mapContainerRef.current || mapRef.current || !window.google?.maps) return;
      mapRef.current = new window.google.maps.Map(mapContainerRef.current, {
        center: HYD_CENTER,
        zoom: 12,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
      });
    };

    if (window.google?.maps) {
      initMap();
      return;
    }

    const existing = document.getElementById('google-maps-script');
    if (existing) {
      existing.addEventListener('load', initMap);
      return () => existing.removeEventListener('load', initMap);
    }

    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    const script = document.createElement('script');
    script.id = 'google-maps-script';
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey || ''}`;
    script.async = true;
    script.defer = true;
    script.onload = initMap;
    document.body.appendChild(script);

    return () => {
      script.onload = null;
    };
  }, []);

  // Place markers when NGOs change
  useEffect(() => {
    if (!mapRef.current || !window.google?.maps) return;
    const g = window.google.maps;

    const markers = ngos
      .filter((n) => typeof n.lat === 'number' && typeof n.lng === 'number')
      .map((ngo) => {
        const marker = new g.Marker({
          position: { lat: ngo.lat, lng: ngo.lng },
          map: mapRef.current,
          title: ngo.name,
        });
        const info = new g.InfoWindow({
          content: `<div style="font-family: system-ui, -apple-system, BlinkMacSystemFont;">
            <div style="font-weight:700;margin-bottom:4px;">${ngo.name}</div>
            <div style="font-size:12px;color:#6b7280;">${ngo.title || ''}</div>
          </div>`,
        });
        marker.addListener('click', () => {
          info.open({ anchor: marker, map: mapRef.current });
        });
        return marker;
      });

    if (markers.length > 0) {
      const bounds = new window.google.maps.LatLngBounds();
      markers.forEach((m) => bounds.extend(m.getPosition()));
      mapRef.current.fitBounds(bounds, 80);
    }

    return () => {
      markers.forEach((m) => m.setMap(null));
    };
  }, [ngos]);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <div
        ref={mapContainerRef}
        style={{ width: '100%', height: '100%', borderRadius: '24px' }}
      />
      {!import.meta.env.VITE_GOOGLE_MAPS_API_KEY && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background:
              'linear-gradient(135deg, rgba(15,23,42,0.9), rgba(30,64,175,0.9))',
            color: 'white',
            textAlign: 'center',
            padding: '24px',
            borderRadius: '24px',
          }}
        >
          <div>
            <div style={{ fontWeight: 800, marginBottom: '8px' }}>
              Google Maps API key missing
            </div>
            <div style={{ fontSize: '0.85rem', opacity: 0.8 }}>
              Set <code>VITE_GOOGLE_MAPS_API_KEY</code> in your <code>.env</code> to enable the live Hyderabad NGO map.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HyderabadNGOMap;

