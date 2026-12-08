import adapter from 'waku/adapters/default';

export default adapter({
  handleRequest: async (input, { renderRsc, renderHtmlFallback }) => {
    if (input.type === 'call') {
      const value = await input.fn(...input.args);
      return renderRsc({}, { value });
    }
    return renderHtmlFallback();
  },
  handleBuild: async ({ generateDefaultHtml }) => {
    await generateDefaultHtml('index.html');
  },
});
