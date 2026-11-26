import React, { useState } from 'react';
import StreetViewNavigator from './views/StreetViewNavigator.jsx';
import IndoorMapView from './views/IndoorMapView.jsx';

export default function App() {
  const [viewMode, setViewMode] = useState('street'); // 'street' | 'floorplan'

  if (viewMode === 'floorplan') {
    return <IndoorMapView onBackToStreetView={() => setViewMode('street')} />;
  }

  return <StreetViewNavigator onOpenFloorPlan={() => setViewMode('floorplan')} />;
}
