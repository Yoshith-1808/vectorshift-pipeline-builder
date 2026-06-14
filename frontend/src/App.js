// App.js — Root component composing Toolbar, Pipeline Canvas, and Submit Button

import PipelineToolbar from './toolbar';
import PipelineUI from './ui';
import SubmitButton from './submit';

function App() {
  return (
    <div className="app-container">
      <PipelineToolbar />
      <PipelineUI />
      <SubmitButton />
    </div>
  );
}

export default App;
