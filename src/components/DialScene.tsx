function InterfaceScene() {
  return (
    <>
      <rect className="scene-outline scene-draw" pathLength="1" x="24" y="22" width="272" height="196" rx="14" />
      <line className="scene-outline scene-draw" pathLength="1" x1="24" y1="50" x2="296" y2="50" />
      <circle className="scene-soft" cx="42" cy="36" r="3.5" />
      <circle className="scene-soft" cx="54" cy="36" r="3.5" />
      <circle className="scene-soft" cx="66" cy="36" r="3.5" />
      <g className="ui-menu">
        <rect className="scene-soft" x="40" y="66" width="46" height="8" rx="4" />
        <rect className="scene-soft" x="40" y="84" width="34" height="8" rx="4" />
        <rect className="scene-soft" x="40" y="102" width="40" height="8" rx="4" />
      </g>
      <rect className="scene-outline ui-card" x="104" y="66" width="82" height="58" rx="8" />
      <rect className="scene-outline ui-card" x="196" y="66" width="82" height="58" rx="8" />
      <g className="ui-card">
        <rect className="scene-text" x="104" y="140" width="174" height="9" rx="4.5" />
        <rect className="scene-soft" x="104" y="157" width="128" height="9" rx="4.5" />
      </g>
      <rect className="scene-accent ui-button" x="104" y="180" width="72" height="24" rx="12" />
      <path className="scene-text ui-pointer" d="M150 192 l0 21 l5.5 -5 l4 9 l4.5 -2 l-4 -9 l7.500 -.5 Z" />
    </>
  );
}

function ApiScene() {
  return (
    <>
      <line className="scene-outline" x1="86" y1="112" x2="234" y2="112" strokeDasharray="3 6" />
      <rect className="scene-outline scene-solid" x="22" y="78" width="64" height="68" rx="12" />
      <path className="scene-outline" d="M40 100 h28 M40 112 h18 M40 124 h24" />
      <rect className="scene-outline scene-solid" x="234" y="78" width="64" height="68" rx="12" />
      <rect className="api-refused" x="234" y="78" width="64" height="68" rx="12" />
      <rect className="api-accepted" x="234" y="78" width="64" height="68" rx="12" />
      <path className="api-check" pathLength="1" d="M254 113 l9 9 l17 -19" />
      <circle className="scene-accent api-first" cx="98" cy="112" r="7" />
      <circle className="scene-accent api-second" cx="98" cy="112" r="7" />
      <text className="scene-label api-label-failed" x="160" y="86">failed</text>
      <text className="scene-label api-label-retry" x="160" y="86">retry</text>
      <text className="scene-label api-label-done" x="160" y="86">done</text>
    </>
  );
}

const columns = [0, 1, 2, 3];
const rows = [0, 1, 2, 3, 4];

function DataScene() {
  return (
    <g className="data-cells">
      {rows.flatMap((row) =>
        columns.map((column) => (
          <rect
            key={`${row}-${column}`}
            className={row === 0 ? "scene-accent" : column === 0 ? "scene-text" : "scene-soft"}
            x={36 + column * 64}
            y={30 + row * 38}
            width="56"
            height="26"
            rx="6"
          />
        )),
      )}
    </g>
  );
}

function CloudScene() {
  return (
    <>
      <path className="scene-outline" d="M22 98 h20 M278 98 h20" strokeDasharray="3 6" />
      <rect className="scene-outline" x="46" y="68" width="136" height="60" rx="14" />
      <rect className="scene-outline cloud-slot" x="58" y="80" width="32" height="36" rx="7" />
      <rect className="scene-outline cloud-slot" x="98" y="80" width="32" height="36" rx="7" />
      <rect className="scene-outline cloud-slot" x="138" y="80" width="32" height="36" rx="7" />
      <path className="scene-outline" d="M182 98 h32" strokeDasharray="3 6" />
      <circle className="scene-outline scene-solid cloud-worker" cx="246" cy="98" r="32" />
      <path className="scene-outline cloud-gear" d="M246 80 v36 M230.400 89 l31.200 18 M230.400 107 l31.200 -18" />
      {[0, 1, 2].map((message) => (
        <rect
          key={message}
          className="scene-accent cloud-message"
          x={206 + message * 30}
          y="160"
          width="20"
          height="20"
          rx="6"
        />
      ))}
      <text className="scene-label cloud-label" x="114" y="54">queue</text>
      <text className="scene-label cloud-label" x="246" y="54">worker</text>
    </>
  );
}

const scenes = { interface: InterfaceScene, api: ApiScene, data: DataScene, cloud: CloudScene };

export function DialScene({ area }: { area: string }) {
  return (
    <div className="dial-stage" aria-hidden="true">
      {Object.entries(scenes).map(([id, Scene]) => (
        <svg
          key={id}
          className={`scene scene-${id}`}
          viewBox="0 0 320 240"
          data-active={id === area ? "" : undefined}
          focusable="false"
        >
          <Scene />
        </svg>
      ))}
    </div>
  );
}
