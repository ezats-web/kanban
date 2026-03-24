import Board from '@/components/Board';

export default function Home() {
  return (
    <main className="flex flex-col h-screen bg-white">
      <header className="bg-dark-navy text-white p-4 shadow-md flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-bottle-green rounded flex items-center justify-center font-bold text-lg">
            K
          </div>
          <h1 className="text-xl font-bold tracking-wide">Kanban MVP</h1>
        </div>
        <div className="text-sm text-gray-300">
          Project Management
        </div>
      </header>
      
      <div className="flex-1 overflow-hidden bg-gray-100/50">
        <Board />
      </div>
    </main>
  );
}
