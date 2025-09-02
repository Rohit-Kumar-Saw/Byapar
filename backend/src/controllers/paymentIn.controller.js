import Party from "../models/party.schema.js";
import SalesInvoice from "../models/salesInvoiceSchema.js";
import { PaymentIn } from "../models/paymentIn.schema.js";

// Create PaymentIn and update invoices
export async function createPaymentIn(req, res) {
  try {
    const {
      partyName,
      paymentAmount,
      paymentDate,
      paymentMode,
      bankAccount,
      clientId,
      notes,
      settledInvoices
    } = req.body;
console.log(req.body)
    // 1. Find party
    const party = await Party.findOne({ partyName });
    if (!party) {
      return res.status(404).json({ message: "Party not found" });
    }

    // 2. Fetch invoices for that party, sorted oldest first
    const invoices = await SalesInvoice.find({ partyId: party._id }).sort({
      salesInvoiceDate: 1,
    });

    let remainingPayment = paymentAmount;
    const settledInvoice = [];

    // 3. Distribute payment across invoices
    for (const invoice of invoices) {
      if (remainingPayment <= 0) break;

      const pendingAmount = invoice.totalAmount - (invoice.settledAmount || 0);

      if (pendingAmount > 0) {
        const settleAmount = Math.min(pendingAmount, remainingPayment);

        invoice.settledAmount = (invoice.settledAmount || 0) + settleAmount;
        await invoice.save();

        settledInvoice.push({
          invoiceId: invoice._id,
          settledAmount: settleAmount,
        });

        remainingPayment -= settleAmount;
      }
    }

    // 4. Save PaymentIn
    const paymentIn = new PaymentIn({
      partyName,
      paymentAmount,
      paymentDate: paymentDate || new Date(),
      paymentMode,
      bankAccount,
      clientId,
      partyId: party._id,
      notes,
      settledInvoices,
    });

    await paymentIn.save();

    // 5. Fetch updated invoices with recalculated settledAmount
    const updatedInvoices = await SalesInvoice.find({
      partyId: party._id,
    }).sort({ salesInvoiceDate: 1 });

    // Recalculate settled from PaymentIn table for accuracy
    const allPayments = await PaymentIn.find({ partyId: party._id });

    const invoicesWithPending = updatedInvoices.map((invoice) => {
      // find all payments related to this invoice
      const paymentsForInvoice = allPayments.flatMap((p) =>
        p.settledInvoices.filter(
          (si) => si.invoiceId.toString() === invoice._id.toString()
        )
      );

      const totalSettled = paymentsForInvoice.reduce(
        (acc, si) => acc + si.settledAmount,
        0
      );

      return {
        invoiceId: invoice._id,
        totalAmount: invoice.totalAmount,
        settledAmount: totalSettled,
        pendingAmount: invoice.totalAmount - totalSettled,
      };
    });

    // 6. Send response
    res.status(201).json({
      message: "Payment recorded successfully",
      paymentIn,
      settledInvoices,
      invoices: invoicesWithPending,
    });
  
  } catch (error) {
    console.error("ERROR IN CREATING PAYMENT IN:", error);
    return res
      .status(500)
      .json({ success: false, msg: "Internal Server Error" });
  }
}

