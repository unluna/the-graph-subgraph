import { TransactionRecord as TransactionRecordEvent } from "../generated/MyTestContract/MyTestContract"
import { TransactionRecord } from "../generated/schema"

export function handleTransactionRecord(event: TransactionRecordEvent): void {
  let record = new TransactionRecord(
    event.transaction.hash.toHex() + "-" + event.logIndex.toString()
  )
  
  record.from = event.params.from
  record.to = event.params.to
  record.value = event.params.value
  record.message = event.params.message
  record.timestamp = event.params.timestamp
  record.transactionId = event.params.transactionId
  record.transactionHash = event.transaction.hash
  record.blockNumber = event.block.number
  record.logIndex = event.logIndex
  
  record.save()
}
