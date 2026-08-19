function EmptyState() {
  return (
    <div className="rounded-lg border border-[#545889]/30 bg-[#212C37] p-8 text-center">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#545889]/30 text-[#B6E8EC]">
        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
        </svg>
      </div>
      <h3 className="mt-3 text-base font-semibold text-white">
        No habits tracked yet
      </h3>
      <p className="mt-1 text-xs text-slate-400 max-w-sm mx-auto">
        Create your first habit above to begin building your contribution streak.
      </p>
    </div>
  );
}

export default EmptyState;
