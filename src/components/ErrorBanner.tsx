export default function ErrorBanner({ message }: { message: string }) {
  return <div role="alert" className="my-3 rounded-lg bg-red-50 text-red-800 p-3 border border-red-200">{message}</div>;
}
