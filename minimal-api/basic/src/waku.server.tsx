import adapter from 'waku/adapters/default';
import { Slot_UNSTABLE as Slot } from 'waku/minimal/client';
import App from './components/App';

export default adapter({
  handleRequest: async (input, { renderRsc, renderHtml }) => {
    if (input.type === 'rsc') {
      return renderRsc({ App: <App name={input.rscPath || 'Waku'} /> });
    }
    if (input.type === 'http' && input.pathname === '/') {
      return renderHtml(
        await renderRsc({ App: <App name="Waku" /> }),
        <Slot id="App" />,
        {
          rscPath: '',
        },
      );
    }
    if (input.type === 'http') {
      return new Response('<h1>Custom Not Found Page</h1>', {
        status: 404,
        headers: { 'content-type': 'text/html' },
      });
    }
  },
  handleBuild: async ({
    rscPathToFileName,
    renderRsc,
    renderHtml,
    generateFile,
  }) => {
    const rscPath = '';
    const stream = await renderRsc({ App: <App name="Waku" /> });
    const [stream1, stream2] = stream.tee();
    await generateFile(rscPathToFileName(rscPath), stream1);
    const res = await renderHtml(stream2, <Slot id="App" />, { rscPath });
    await generateFile('index.html', res.body!);
  },
});
