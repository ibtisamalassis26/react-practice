import { useState } from 'react';
import BusCard from './components/BusCard';
import AddBusForm from './components/AddBusForm';  
import Header from './components/Header';
import './App.css';

export default function App() {
  const initialDataset = [
    { id: 1, routeNumber: "101", destination: "Downtown Central Terminal", eta: 5, originalEta: 5, status: "On Time", originalStatus: "On Time" },
    { id: 2, routeNumber: "202", destination: "University Campus Express", eta: 12, originalEta: 12, status: "Delayed", originalStatus: "Delayed" },
    { id: 3, routeNumber: "305", destination: "Airport Shuttles & North Hub", eta: 18, originalEta: 18, status: "On Time", originalStatus: "On Time" }
  ];

  const [buses, setBuses] = useState(initialDataset);
  const [searchTerm, setSearchTerm] = useState('');

  const handleRefreshETAs = () => {
    setBuses(prevBuses =>
      prevBuses.map(bus => {
        if (bus.eta === 0) {
          return {
            ...bus,
            eta: bus.originalEta,
            status: bus.originalStatus
          };
        }

        const nextEta = Math.max(0, bus.eta - 1);

        return {
          ...bus,
          eta: nextEta,
          status: nextEta === 0 ? "Arrived" : bus.status
        };
      })
    );
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleDeleteBus = (id) => {
    setBuses(buses.filter(bus => bus.id !== id));
  };

  const handleAddBus = (newBus) => {
    const parsedEta = parseInt(newBus.eta, 10) || 10;
    const busWithOriginals = {
      ...newBus,
      eta: parsedEta,
      originalEta: parsedEta,
      originalStatus: newBus.status || "On Time"
    };
    setBuses([...buses, busWithOriginals]);
  };

  const filteredBuses = buses.filter(bus => 
    bus.routeNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bus.destination.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      {/* Replaced <h2> with the Header component */}
      <Header totalRoutes={filteredBuses.length} />

      <AddBusForm onAddBus={handleAddBus} />

      <div className="controls-bar">
        <input 
          type="text"
          placeholder="🔍 Filter routes..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="search-input"
        />

        <button onClick={handleRefreshETAs} className="refresh-btn">
          🔄 Refresh ETAs
        </button>
      </div>

      {/* Grid Container for Cards */}
      <div className="bus-list">
        {filteredBuses.map(bus => (
          <BusCard 
            key={bus.id} 
            id={bus.id}
            routeNumber={bus.routeNumber}
            destination={bus.destination}
            eta={bus.eta}
            status={bus.status}
            onDelete={handleDeleteBus}
          />
        ))}
      </div>
    </div>
  );
}