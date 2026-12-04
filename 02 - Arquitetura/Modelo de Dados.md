# Modelo de dados

Os objetos do mapa devem ser descritos por dados serializáveis, nunca por instâncias Three.js.

```ts
interface MapObject {
  id: string;
  type: "cube" | "ramp" | "sphere" | "cylinder" | "spawn";
  name: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: string;
  anchored: boolean;
  collidable: boolean;
}

interface MapDocument {
  schemaVersion: 1;
  id: string;
  name: string;
  updatedAt: string;
  objects: MapObject[];
}
```

Revisar este contrato antes de implementar colaboração e importação/exportação.
