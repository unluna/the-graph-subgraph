
import { DataLogged as DataLoggedEvent } from "../generated/DataLogger/DataLogger"
import { DataLogged } from "../generated/schema"

export function handleDataLogged(event: DataLoggedEvent): void {
  const id = event.transaction.hash.toHex() + "-" + event.logIndex.toString()
  let rec = new DataLogged(id)
  rec.logId = event.params.id
  rec.message = event.params.message
  rec.timestamp = event.params.timestamp
  rec.transactionHash = event.transaction.hash
  rec.blockNumber = event.block.number
  rec.logIndex = event.logIndex
  rec.save()
}
