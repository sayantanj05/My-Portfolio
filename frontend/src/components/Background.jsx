export default function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <svg className="network-nodes" viewBox="0 0 1200 800" preserveAspectRatio="none">
        <g>
          <line className="n-line" x1="120" y1="140" x2="240" y2="220" />
          <line className="n-line" x1="240" y1="220" x2="360" y2="160" />
          <line className="n-line" x1="360" y1="160" x2="520" y2="250" />
          <line className="n-line" x1="520" y1="250" x2="660" y2="190" />
          <line className="n-line" x1="660" y1="190" x2="820" y2="300" />
          <line className="n-line" x1="820" y1="300" x2="980" y2="240" />
          <line className="n-line" x1="980" y1="240" x2="1060" y2="360" />

          <line className="n-line" x1="120" y1="300" x2="260" y2="360" />
          <line className="n-line" x1="260" y1="360" x2="420" y2="320" />
          <line className="n-line" x1="420" y1="320" x2="560" y2="420" />
          <line className="n-line" x1="560" y1="420" x2="720" y2="360" />
          <line className="n-line" x1="720" y1="360" x2="860" y2="470" />
          <line className="n-line" x1="860" y1="470" x2="1040" y2="410" />

          <line className="n-line" x1="160" y1="520" x2="320" y2="500" />
          <line className="n-line" x1="320" y1="500" x2="460" y2="560" />
          <line className="n-line" x1="460" y1="560" x2="620" y2="520" />
          <line className="n-line" x1="620" y1="520" x2="760" y2="610" />
          <line className="n-line" x1="760" y1="610" x2="920" y2="560" />
        </g>

        <g>
          <circle className="n-node n1" cx="120" cy="140" r="4.6" />
          <circle className="n-node n2" cx="240" cy="220" r="3.8" />
          <circle className="n-node" cx="360" cy="160" r="4.2" />
          <circle className="n-node n3" cx="520" cy="250" r="4.6" />
          <circle className="n-node" cx="660" cy="190" r="3.9" />
          <circle className="n-node n2" cx="820" cy="300" r="4.4" />
          <circle className="n-node" cx="980" cy="240" r="3.7" />
          <circle className="n-node n3" cx="1060" cy="360" r="4.5" />

          <circle className="n-node" cx="120" cy="300" r="3.9" />
          <circle className="n-node n2" cx="260" cy="360" r="4.6" />
          <circle className="n-node" cx="420" cy="320" r="3.7" />
          <circle className="n-node n3" cx="560" cy="420" r="4.4" />
          <circle className="n-node" cx="720" cy="360" r="3.8" />
          <circle className="n-node n2" cx="860" cy="470" r="4.3" />
          <circle className="n-node" cx="1040" cy="410" r="3.9" />

          <circle className="n-node n3" cx="160" cy="520" r="4.2" />
          <circle className="n-node" cx="320" cy="500" r="3.6" />
          <circle className="n-node n2" cx="460" cy="560" r="4.5" />
          <circle className="n-node" cx="620" cy="520" r="3.9" />
          <circle className="n-node n3" cx="760" cy="610" r="4.2" />
          <circle className="n-node" cx="920" cy="560" r="3.8" />
        </g>
      </svg>
    </div>
  )
}