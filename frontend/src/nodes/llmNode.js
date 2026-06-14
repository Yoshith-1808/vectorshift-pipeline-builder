// llmNode.js — LLM node refactored to use BaseNode abstraction

import BaseNode from './BaseNode';

const LLMNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      icon="🧠"
      accent="var(--node-llm)"
      inputs={[
        { id: 'system', label: 'System' },
        { id: 'prompt', label: 'Prompt' },
      ]}
      outputs={[{ id: 'response', label: 'Response' }]}
    >
      <span className="node-info-text">
        This is a LLM node. It takes a system prompt and user prompt, and produces a response using a language model.
      </span>
    </BaseNode>
  );
};

export default LLMNode;
