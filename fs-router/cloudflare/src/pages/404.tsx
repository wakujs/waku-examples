export default function NotFoundPage() {
  return (
    <div>
      <title>Not Found</title>
      <h1>Not Found</h1>
    </div>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
