import React, { useEffect, useRef, useState } from 'react';
import Map, { Marker, Source, Layer, NavigationControl, GeolocateControl } from 'react-map-gl';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Car, User } from 'lucide-react';
import { useSocketStore } from '../store/socketStore';

const MAPBOX_TOKEN = process.env.REACT_APP_MAPBOX_TOKEN;

const RealTimeMap = ({ ride, showRoute = true, height = '400px' }) => {
  const mapRef = useRef();
  const [viewport, setViewport] = useState({
    longitude: -74.006,
    latitude: 40.7128,
    zoom: 12,
  });
  const [userLocation, setUserLocation] = useState(null);
  const { activeRide, sendLocationUpdate } = useSocketStore();

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            longitude: position.coords.longitude,
            latitude: position.coords.latitude,
          };
          setUserLocation(location);
          setViewport(prev => ({ ...prev, ...location }));
          
          // Send location update if user is in an active ride
          if (activeRide) {
            sendLocationUpdate(location);
          }
        },
        (error) => console.error('Error getting location:', error),
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    }
  }, [activeRide, sendLocationUpdate]);

  // Route data for visualization
  const routeData = ride?.route ? {
    type: 'Feature',
    properties: {},
    geometry: {
      type: 'LineString',
      coordinates: [
        [ride.route.from.coordinates[0], ride.route.from.coordinates[1]],
        [ride.route.to.coordinates[0], ride.route.to.coordinates[1]],
      ],
    },
  } : null;

  const routeLayerStyle = {
    id: 'route',
    type: 'line',
    source: 'route',
    layout: {
      'line-join': 'round',
      'line-cap': 'round',
    },
    paint: {
      'line-color': '#FF4FA1',
      'line-width': 4,
      'line-opacity': 0.8,
    },
  };

  return (
    <div className="relative rounded-lg overflow-hidden shadow-lg" style={{ height }}>
      <Map
        ref={mapRef}
        {...viewport}
        onMove={evt => setViewport(evt.viewState)}
        mapboxAccessToken={MAPBOX_TOKEN}
        mapStyle="mapbox://styles/mapbox/dark-v11"
        className="w-full h-full"
      >
        {/* Navigation Controls */}
        <NavigationControl position="top-right" />
        <GeolocateControl
          position="top-right"
          trackUserLocation={true}
          showUserHeading={true}
        />

        {/* Route Line */}
        {showRoute && routeData && (
          <Source id="route" type="geojson" data={routeData}>
            <Layer {...routeLayerStyle} />
          </Source>
        )}

        {/* Pickup Location Marker */}
        {ride?.route?.from && (
          <Marker
            longitude={ride.route.from.coordinates[0]}
            latitude={ride.route.from.coordinates[1]}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="bg-emeraldGreen p-2 rounded-full shadow-lg"
            >
              <MapPin className="h-6 w-6 text-white" />
            </motion.div>
          </Marker>
        )}

        {/* Destination Marker */}
        {ride?.route?.to && (
          <Marker
            longitude={ride.route.to.coordinates[0]}
            latitude={ride.route.to.coordinates[1]}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="bg-crimsonRed p-2 rounded-full shadow-lg"
            >
              <Navigation className="h-6 w-6 text-white" />
            </motion.div>
          </Marker>
        )}

        {/* Driver's Current Location */}
        {activeRide?.currentLocation && (
          <Marker
            longitude={activeRide.currentLocation.longitude}
            latitude={activeRide.currentLocation.latitude}
          >
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 360],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="bg-electricPink p-3 rounded-full shadow-lg animate-pulse-glow"
            >
              <Car className="h-6 w-6 text-white" />
            </motion.div>
          </Marker>
        )}

        {/* User's Current Location */}
        {userLocation && (
          <Marker
            longitude={userLocation.longitude}
            latitude={userLocation.latitude}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="bg-deepPurple p-2 rounded-full shadow-lg border-2 border-white"
            >
              <User className="h-5 w-5 text-white" />
            </motion.div>
          </Marker>
        )}
      </Map>

      {/* Map Overlay Info */}
      {ride && (
        <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm text-white p-3 rounded-lg">
          <div className="text-sm font-medium">
            {ride.route?.from?.address} → {ride.route?.to?.address}
          </div>
          <div className="text-xs text-gray-300 mt-1">
            Distance: {ride.route?.distance}km • Duration: {ride.route?.duration}min
          </div>
        </div>
      )}

      {/* Real-time Status */}
      {activeRide && (
        <div className="absolute bottom-4 right-4 bg-electricPink/90 backdrop-blur-sm text-white p-2 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Live Tracking</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default RealTimeMap;
