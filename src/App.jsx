/**
 * Application component
 * @returns {JSX.Element} content of the Application
 */
function App() {
  return (
    <div className="app">
      <header className="app__header header">header</header>
      <main className="app__main">
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
          <h1 className="text-3xl font-bold text-red-500">Hello world!</h1>
        </div>
      </main>
      <footer className="app__footer footer">footer</footer>
    </div>
  );
}

export default App;
