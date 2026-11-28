function clonePegs(pegs) {
  return {
    A: [...pegs.A],
    B: [...pegs.B],
    C: [...pegs.C],
  }
}

export function generateHanoiReplay(
  numDisks,
  {
    seed = 1,
    stepDurationMs = 100,
    source = 'A',
    auxiliary = 'B',
    destination = 'C',
  } = {}
) {
  const pegs = {
    [source]: Array.from({ length: numDisks }, (_, i) => numDisks - i),
    [auxiliary]: [],
    [destination]: [],
  }

  const moves = []
  const snapshots = [
    {
      stepIndex: 0,
      timestampMs: 0,
      pegs: clonePegs(pegs),
    },
  ]

  function solve(n, from, to, aux) {
    if (n === 0) return
    solve(n - 1, from, aux, to)

    const disk = pegs[from].pop()
    pegs[to].push(disk)
    const stepIndex = moves.length + 1

    moves.push({
      stepIndex,
      disk,
      from,
      to,
      durationMs: stepDurationMs,
      timestampMs: stepIndex * stepDurationMs,
    })

    snapshots.push({
      stepIndex,
      timestampMs: stepIndex * stepDurationMs,
      pegs: clonePegs(pegs),
    })

    solve(n - 1, aux, to, from)
  }

  solve(numDisks, source, destination, auxiliary)

  return {
    seed,
    numDisks,
    stepDurationMs,
    totalMoves: moves.length,
    moves,
    snapshots,
    finalPegs: clonePegs(pegs),
  }
}
