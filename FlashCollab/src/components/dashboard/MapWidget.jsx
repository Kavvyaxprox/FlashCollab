export default function MapWidget() {
  return (
    <div className="map-widget">
      <div className="map-ping map-ping1" />
      <div className="map-ping map-ping2" />
      <div className="map-ping map-ping3" />
      <div style={{ position:'relative', textAlign:'center', zIndex:1 }}>
        <div style={{ fontSize:'2rem' }}>🗺️</div>
        <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, marginTop:8, color:'var(--text)' }}>
          Hackathons Near You
        </div>
        <div style={{ fontSize:'0.85rem', color:'var(--muted)', marginTop:4 }}>
          3 events within 50km of Ghaziabad
        </div>
        <button style={{
          marginTop:12, padding:'8px 20px', borderRadius:8,
          background:'linear-gradient(135deg,var(--violet),var(--hot))',
          color:'white', border:'none',
          fontFamily:"'Space Grotesk',sans-serif",
          fontWeight:700, fontSize:'0.85rem', cursor:'none',
        }}>
          View on Map →
        </button>
      </div>
    </div>
  );
}
