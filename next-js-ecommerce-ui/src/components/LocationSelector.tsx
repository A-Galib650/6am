'use client';

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/ui/popover';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';

import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';
import { FiMapPin } from 'react-icons/fi';

const containerStyle = {
  width: '100%',
  height: '384px',
};

const defaultCenter = { lat: 23.8103, lng: 90.4125 }; // Dhaka

const isValidCoords = (coords: { lat: number; lng: number }) => {
  return (
    coords.lat >= 20 && coords.lat <= 27 &&
    coords.lng >= 88 && coords.lng <= 92
  );
};

export default function LocationSelector() {
  const [location, setLocation] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('location') || '';
    }
    return '';
  });

  const [selectedCoords, setSelectedCoords] = useState<{ lat: number; lng: number } | null>(() => {
    if (typeof window !== 'undefined') {
      const coords = localStorage.getItem('selectedCoords');
      if (coords) {
        try {
          const parsed = JSON.parse(coords);
          if (isValidCoords(parsed)) {
            return parsed;
          }
        } catch {
          // ignore invalid JSON
        }
      }
    }
    return null;
  });

  const [dialogOpen, setDialogOpen] = useState(false);

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
  });

  
  useEffect(() => {
    async function setAddressFromCoords() {
      if (selectedCoords && !location) {
        const address = await handleReverseGeocode(selectedCoords.lat, selectedCoords.lng);
        setLocation(address);
      }
    }
    setAddressFromCoords();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCoords]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('location', location);
      if (selectedCoords) {
        localStorage.setItem('selectedCoords', JSON.stringify(selectedCoords));
      }
    }
  }, [location, selectedCoords]);

  const handleReverseGeocode = async (lat: number, lng: number): Promise<string> => {
    try {
      const geocoder = new google.maps.Geocoder();
      const results = await new Promise<google.maps.GeocoderResult[]>((resolve, reject) => {
        geocoder.geocode({ location: { lat, lng } }, (results, status) => {
          if (status === 'OK' && results) {
            resolve(results);
          } else {
            reject(status);
          }
        });
      });
      if (results[0]) {
        return results[0].formatted_address;
      }
      return `${lat.toFixed(4)},${lng.toFixed(4)}`;
    } catch {
      return `${lat.toFixed(4)},${lng.toFixed(4)}`;
    }
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        const address = await handleReverseGeocode(latitude, longitude);
        setLocation(address);
        setSelectedCoords({ lat: latitude, lng: longitude });
      },
      () => alert('Unable to retrieve your location.')
    );
  };

  const onMapClick = useCallback(
    (event: google.maps.MapMouseEvent) => {
      if (event.latLng) {
        const lat = event.latLng.lat();
        const lng = event.latLng.lng();
        setSelectedCoords({ lat, lng });
      }
    },
    []
  );

  const handleConfirmMap = async () => {
    if (selectedCoords) {
      const address = await handleReverseGeocode(selectedCoords.lat, selectedCoords.lng);
      setLocation(address);
    }
    setDialogOpen(false);
  };

  if (loadError) return <p>Error loading maps</p>;
  if (!isLoaded) return <p>Loading Maps...</p>;

  return (
    <>
      <div className="w-full px-4 lg:px-0 flex justify-center lg:justify-start">
        <Popover>
          <PopoverTrigger asChild>
            <p
              className="truncate max-w-xs flex items-center gap-2 cursor-pointer hover:text-green-600"
              title={location || 'Choose Location'}
            >
              <FiMapPin className="text-green-600" />
              {location || 'Choose Location'}
            </p>
          </PopoverTrigger>
          <PopoverContent className="w-72">
            <Button
              variant="ghost"
              onClick={getCurrentLocation}
              className="w-full justify-center gap-2 text-green-700 hover:bg-green-100"
            >
              Use Current Location
            </Button>

            <Button
              variant="default"
              className="w-full mt-2 bg-green-600 hover:bg-green-700"
              onClick={() => setDialogOpen(true)}
            >
              📍 Pick from map
            </Button>
          </PopoverContent>
        </Popover>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Select Location from Map</DialogTitle>
          </DialogHeader>

          <GoogleMap
            mapContainerStyle={containerStyle}
            center={selectedCoords ?? defaultCenter}
            zoom={selectedCoords ? 14 : 6}
            onClick={onMapClick}
          >
            {selectedCoords && <Marker position={selectedCoords} />}
          </GoogleMap>

          <DialogFooter>
            <Button
              onClick={handleConfirmMap}
              disabled={!selectedCoords}
              className="bg-green-600 hover:bg-green-800"
            >
              Confirm Location
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
