// Steg 2b · Felläge. role="alert" läses upp direkt av skärmläsare, eftersom det är viktigt.
import Button from "./Button.tsx";

type FelmeddelandeProps = {
  meddelande: string;
  onForsokIgen: () => void;
};

export default function Felmeddelande({ meddelande, onForsokIgen }: FelmeddelandeProps) {
  return (
    <div role="alert">
      <p>{meddelande}</p>
      <Button onClick={onForsokIgen}>Försök igen</Button>
    </div>
  );
}
