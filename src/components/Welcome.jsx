function Welcome(props) {
  return <h1>Welcome, {props.name}!</h1>;
}

export default function App() {
  return (
    <div>
      <Welcome name="Deepak" />
      <Welcome name="Ramu" />
    </div>
  );
}
