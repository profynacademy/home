/* Authored lessons and assessments for Profyn Around the Globe. */
const WORLD_COURSES = {
  "india-upi": {
    "lessons": [
      {
        "n": 1,
        "title": "Read the payment before you approve it",
        "shape": "Applied practice",
        "body": "<p><strong>Learning objective:</strong> Identify the payer, recipient and amount on a UPI payment screen.</p><h3>Start with the direction</h3><p>Unified Payments Interface, or UPI, lets people transfer money electronically in India. You may reach a payment screen by scanning a QR code or choosing a recipient in your app. Treat the screen as a payment instruction. Before approving, read it in plain language: ‘I am sending this amount, from this account, to this person.’ If you cannot make that sentence match what you intended, back out. A familiar app, a convincing logo and a QR code on a printed sign cannot tell you whether the payment is correct.</p>\n<h3>Check the three pieces separately</h3><p>The direction tells you whether money is leaving your account. The recipient name or UPI ID tells you where it goes. The amount tells you what actually leaves. A matching amount does not fix an unexpected name, and a matching name does not fix an extra zero. Confirm the intended payee through a channel you had already verified, such as asking the person in front of you to open their own UPI profile. Some names may legitimately differ from a seller’s display name, but let the seller explain the difference and verify the destination before paying.</p>\n<h3>Work it through</h3><p>Priya agrees to buy a used desk lamp from Kavya for ₹850. They meet and Priya checks that the lamp switches on. Kavya shows the payment details from her app. Priya’s screen says ‘Pay ₹850’ to a recipient consistent with the details they just verified. The total is the agreed price. If it showed ₹8,500 instead, Priya would be authorising ₹7,650 more than agreed. If it showed somebody else’s account, the ₹850 would still be going to the wrong destination. In either case, she backs out before authorising anything. These are fictional names and amounts.</p>\n<h3>Check the plan against real life</h3><p>If you’re at a busy market, don’t let the queue choose for you. Before opening the app, ask for the price and the recipient details. If the seller uses a shop account under a business name, ask them to confirm the name and identifier they expect on your screen. Compare the full visible identifier where possible. A similar-looking name is weaker evidence than matching the details the seller opened in front of you. That check is useful when several people put codes next to one another, or when a seller sends a code in a group chat.</p><p>A payment can show as pending after you have already approved it. In that case, check the app’s record for the first attempt before trying again. If you cannot tell whether the money went through, share the transaction reference with the seller or official support as appropriate, with private information removed. The aim is to resolve one attempt instead of creating two. A duplicate transfer would change the price you actually paid, even though each individual instruction looked correct.</p>\n<h3>Try it before you pay</h3><p>A second seller offers an ₹1,250 calculator. Make three columns in your notes: transaction direction, recipient, amount. Compare a screen that says ‘Pay ₹1,250’ to the verified seller with a screen saying ‘Pay ₹1,520’ to that same seller. The second differs by ₹270, so cancel and re-enter the agreed amount through the verified payment route. If you cannot work out why either screen appeared, do not approve it as a test. Ask for the verified details again. Then change only the recipient and repeat the decision. Both details have to pass independently.</p>\n<h3>Takeaway</h3><p>Read direction, recipient and amount aloud to yourself before authorising. For a secondhand purchase, inspect the item and verify the destination before making the payment.</p><p class=\"lesson-source\"><strong>Official sources:</strong> <a href=\"https://www.npci.org.in/fraud-awareness\" target=\"_blank\" rel=\"noopener noreferrer\">NPCI · UPI fraud awareness</a> · <a href=\"https://www.npci.org.in/what-we-do/upi/faqs\" target=\"_blank\" rel=\"noopener noreferrer\">NPCI · UPI FAQs</a></p>",
        "quiz": [
          {
            "q": "Kavya agreed to ₹850. The app says Pay ₹8,500 to Kavya. What should Priya do?",
            "o": [
              "Cancel and correct the amount",
              "Approve because the recipient matches",
              "Approve and ask for a later refund"
            ],
            "a": 0,
            "why": "The payment is ₹7,650 above the agreed price. Correct it before authorising."
          },
          {
            "q": "What does the recipient field tell you?",
            "o": [
              "Whether the item works",
              "Where the money will go",
              "Whether the seller will offer a refund"
            ],
            "a": 1,
            "why": "The recipient field identifies the payment destination. It does not verify the goods or the seller’s promises."
          },
          {
            "q": "A QR opens the right price but an unfamiliar name. Which step comes first?",
            "o": [
              "Send the full price to see what happens",
              "Assume a matching amount verifies the name",
              "Verify the intended destination independently"
            ],
            "a": 2,
            "why": "A matching amount is one check. Confirm the unexpected payee with independently verified details."
          },
          {
            "q": "What should a payment instruction read like before you approve?",
            "o": [
              "I am sending this amount to this recipient",
              "A QR was scanned, so nothing leaves my account",
              "The seller says it is probably right"
            ],
            "a": 0,
            "why": "Naming the direction, amount and recipient makes each part of the decision explicit."
          },
          {
            "q": "A screen says Pay ₹1,520 instead of ₹1,250. What is the difference?",
            "o": [
              "₹170",
              "₹270",
              "₹2,770"
            ],
            "a": 1,
            "why": "₹1,520 minus ₹1,250 is ₹270."
          }
        ]
      },
      {
        "n": 2,
        "title": "Separate an incoming payment from a request",
        "shape": "Applied practice",
        "body": "<p><strong>Learning objective:</strong> Tell a payment you receive apart from a request asking you to send money.</p><h3>A request is not a receipt</h3><p>A payment request asks someone to make a payment. When a request appears in your app, pay attention to whose money the approval would move. A stranger can describe an outgoing transfer as a refund, reward or test. The label in a message does not change the instruction in the app. A QR you display so a buyer can identify your account is different from scanning a QR sent by that buyer and approving a transfer yourself. When you are expecting money, check your own account activity to see whether it arrived.</p>\n<h3>Keep authorisation private</h3><p>NPCI’s fraud guidance says that scanning a QR and entering a UPI PIN is for making a payment, not receiving one. Do not provide your PIN in a chat, over a call or in a page someone sends you. When a person says ‘enter your PIN to receive,’ stop the exchange. Access the payment app through its usual icon and check your transaction history there. If you need provider support, find it in the app or through the provider’s official site. A contact supplied by the person pressuring you is not independent.</p>\n<h3>Work it through</h3><p>Nikhil lists a used backpack at ₹600. A buyer sends an image saying ‘₹600 credited’ and tells Nikhil to tap a pending request and enter his PIN to release the money. Nikhil’s own app shows an outgoing ₹600 instruction and no incoming ₹600 in his activity. Approving would spend ₹600. It would not leave him with an extra ₹600. He rejects the request and keeps the backpack. A normal buyer can send the agreed amount using the payment details Nikhil has chosen to share, without asking him to authorise an outgoing payment.</p>\n<h3>Check the plan against real life</h3><p>Look at the order of events. In a normal incoming transfer, the other person takes the steps to send it. Your task as the seller is to confirm receipt and match it to the sale. In a suspicious exchange, the other person keeps giving you steps to take, and you discover that the final step authorises money going out. A phrase such as ‘pending credit’ in chat cannot change that order. If you are unsure what a screen means, close it, open your own app independently, and review your transactions.</p><p>Rehearse a short reply that ends the pressure: ‘I’ll check my own payment history. I won’t approve a request to receive money.’ A legitimate buyer can complete the transaction using a method you both understand. You don’t have to share a balance screenshot or give a stranger access to your device to prove that a payment has arrived. Keep the price and transaction reference with your sale record so you can tell two similar transactions apart.</p>\n<h3>Try it on paper</h3><p>Sort these three messages: ‘I’ve sent ₹600; check your account,’ ‘Approve this ₹600 request to receive the money,’ and ‘Your app shows an incoming ₹600 for this sale.’ For the first, check your own app. For the second, reject the outgoing request. For the third, use your own confirmed activity as the evidence, matching the amount and transaction to the sale. If a transfer is pending or you can only see a screenshot from someone else, wait for a confirmed incoming transaction before handing over the item. Do not ask the buyer to send it again until you’ve checked the status.</p>\n<h3>Takeaway</h3><p>Check incoming money in your own app. A screenshot, a request or a PIN prompt does not prove that you were paid.</p><p class=\"lesson-source\"><strong>Official sources:</strong> <a href=\"https://www.npci.org.in/fraud-awareness\" target=\"_blank\" rel=\"noopener noreferrer\">NPCI · UPI fraud awareness</a> · <a href=\"https://www.npci.org.in/what-we-do/upi/faqs\" target=\"_blank\" rel=\"noopener noreferrer\">NPCI · UPI FAQs</a></p>",
        "quiz": [
          {
            "q": "A buyer asks for your UPI PIN to release a ₹600 payment. What should you do?",
            "o": [
              "Share the PIN privately with the buyer",
              "Stop and decline the request",
              "Enter it because you are the seller"
            ],
            "a": 1,
            "why": "NPCI says a PIN is not needed to receive money. A request to enter it to receive is a warning sign."
          },
          {
            "q": "Which is the useful evidence that the ₹600 arrived?",
            "o": [
              "A screenshot sent by the buyer",
              "A pending outgoing approval screen",
              "Confirmed incoming activity in your own app"
            ],
            "a": 2,
            "why": "Use the records you can access yourself. A sender’s image is not proof of a receipt."
          },
          {
            "q": "What does an outgoing ₹600 payment request ask you to do?",
            "o": [
              "Send ₹600 if you approve it",
              "Collect ₹600 when you approve it",
              "Check your balance without moving money"
            ],
            "a": 0,
            "why": "A payment request is an instruction to pay when authorised."
          },
          {
            "q": "How should you find support after a suspicious request?",
            "o": [
              "Call the number a stranger sent",
              "Use the app or the provider’s official site",
              "Give the stranger your PIN for verification"
            ],
            "a": 1,
            "why": "A verified support channel is independent of the suspicious message."
          },
          {
            "q": "Your payment history says pending. What should you do with the item?",
            "o": [
              "Hand it over because the buyer has a screenshot",
              "Make the buyer pay twice immediately",
              "Hold it and check the status first"
            ],
            "a": 2,
            "why": "A pending status has not confirmed receipt. Check before transferring the item or asking for a second payment."
          }
        ]
      },
      {
        "n": 3,
        "title": "Make the secondhand purchase decision",
        "shape": "Applied practice",
        "body": "<p><strong>Learning objective:</strong> Choose proceed, verify or stop based on evidence from the seller and the UPI screen.</p><h3>Start with what you agreed to</h3><p>Remember the price, what you are buying and when you agreed to pay. This gives you something to compare with the screen. If it is a used headset, ask to inspect it and test both sides. A payment can reach a correct account while the item itself is faulty. On the other hand, a working item does not make a new payment destination trustworthy. Check both parts of the purchase independently. If the seller puts pressure on you, pause rather than abandoning one of the checks.</p>\n<h3>Use three decisions</h3><p>Proceed only when you intend to send money, the recipient and amount match, and you are satisfied with the item. Verify when there is a discrepancy that could have an ordinary explanation, such as a different payee name. Verification means getting new evidence, not asking the same person to repeat ‘trust me.’ Stop when an apparent refund asks for a PIN or an outgoing transfer, when the seller refuses reasonable verification, or when their time pressure prevents you from checking. You don’t need to settle whether the person intended to scam you in order to stop.</p>\n<h3>Work it through</h3><p>Amrita agrees to pay ₹1,400 for a used headset. After testing it, she scans a QR sent in chat. The app says ‘Pay ₹1,400’ to a name she cannot connect to the seller. Her current decision is verify. She asks to see the seller’s payment details in person. Suppose the seller cannot explain the account, then sends a fresh QR and says Amrita must enter her PIN to receive a ₹200 ‘reservation refund.’ Her decision changes to stop. If that new screen actually authorises an outgoing ₹200, approving it would make her ₹200 poorer rather than giving her ₹200 back.</p>\n<h3>Check the plan against real life</h3><p>Agree in advance whether a reservation payment is part of the deal. If an item costs ₹1,400 and you have already sent a confirmed ₹200 deposit, the balance is ₹1,200. Write that calculation down before opening the app. A request for the full ₹1,400 would take the total cash paid to ₹1,600, even with the correct seller. This new discrepancy does not require you to call the seller dishonest. It gives you a clear reason to pause and ask the seller to confirm the outstanding amount.</p><p>Before leaving home, decide the maximum amount you are willing to lose or spend if the sale falls through, including travel. That makes it easier to stop after paying for the trip or spending time in chat. The fact that you have already travelled to meet someone is unrelated to whether the displayed payee and amount match. Settle those things before approving a payment, and leave if you can’t get an answer.</p>\n<h3>Try the decision in three versions</h3><p>Version A: the headset works, the screen says ‘Pay ₹1,400’ to the verified seller, and Amrita wants to complete the sale. Proceed. Version B: the headset works but a relative’s name appears. Verify the destination separately or leave the purchase. Version C: the seller says to pay first and approve a second screen to get a refund, then threatens to block the chat. Stop. Write one line for each version explaining what would change your decision. If money has already left your account suspiciously, keep the transaction reference and other records and contact your bank or payment provider through its official channels promptly.</p>\n<h3>Takeaway</h3><p>Use the same decision before each instruction, even if you checked the previous one. The item, direction, recipient and amount decide whether to proceed.</p><p class=\"lesson-source\"><strong>Official sources:</strong> <a href=\"https://www.npci.org.in/fraud-awareness\" target=\"_blank\" rel=\"noopener noreferrer\">NPCI · UPI fraud awareness</a> · <a href=\"https://www.npci.org.in/what-we-do/upi/faqs\" target=\"_blank\" rel=\"noopener noreferrer\">NPCI · UPI FAQs</a></p>",
        "quiz": [
          {
            "q": "The item works, the app shows the agreed amount and the seller’s verified details. What can Amrita do if she wants the item?",
            "o": [
              "Approve every future request from this seller",
              "Pay a second time to prove receipt",
              "Proceed with that payment"
            ],
            "a": 2,
            "why": "The checks apply to this one intended payment."
          },
          {
            "q": "An unexplained payee appears before approval. Which decision fits now?",
            "o": [
              "Verify before sending",
              "Proceed because the headset works",
              "Approve to identify the seller afterward"
            ],
            "a": 0,
            "why": "The condition of the item does not verify the account that receives the money."
          },
          {
            "q": "What changes the decision to stop in Amrita’s example?",
            "o": [
              "She tested both sides of the headset",
              "A refund QR asks her to approve an outgoing payment",
              "The verified price is ₹1,400"
            ],
            "a": 1,
            "why": "An outgoing payment cannot release an incoming refund."
          },
          {
            "q": "If suspicious money has already left, what is a useful first step?",
            "o": [
              "Send another payment to reverse it",
              "Post the PIN publicly with the receipt",
              "Save the reference and contact official bank or app support"
            ],
            "a": 2,
            "why": "Records help the official support team investigate without exposing authorisation details."
          },
          {
            "q": "When is it acceptable to skip recipient verification?",
            "o": [
              "Never simply because the seller is rushing you",
              "When the seller says another buyer is waiting",
              "Whenever the price is under ₹1,500"
            ],
            "a": 0,
            "why": "Pressure and purchase size do not show where the money will go."
          }
        ]
      }
    ],
    "exam": [
      {
        "q": "Kavya agreed to ₹850. The app says Pay ₹8,500 to Kavya. What should Priya do?",
        "o": [
          "Cancel and correct the amount",
          "Approve because the recipient matches",
          "Approve and ask for a later refund"
        ],
        "a": 0,
        "why": "The payment is ₹7,650 above the agreed price. Correct it before authorising."
      },
      {
        "q": "What does the recipient field tell you?",
        "o": [
          "Whether the item works",
          "Where the money will go",
          "Whether the seller will offer a refund"
        ],
        "a": 1,
        "why": "The recipient field identifies the payment destination. It does not verify the goods or the seller’s promises."
      },
      {
        "q": "A QR opens the right price but an unfamiliar name. Which step comes first?",
        "o": [
          "Send the full price to see what happens",
          "Assume a matching amount verifies the name",
          "Verify the intended destination independently"
        ],
        "a": 2,
        "why": "A matching amount is one check. Confirm the unexpected payee with independently verified details."
      },
      {
        "q": "What should a payment instruction read like before you approve?",
        "o": [
          "I am sending this amount to this recipient",
          "A QR was scanned, so nothing leaves my account",
          "The seller says it is probably right"
        ],
        "a": 0,
        "why": "Naming the direction, amount and recipient makes each part of the decision explicit."
      },
      {
        "q": "A screen says Pay ₹1,520 instead of ₹1,250. What is the difference?",
        "o": [
          "₹170",
          "₹270",
          "₹2,770"
        ],
        "a": 1,
        "why": "₹1,520 minus ₹1,250 is ₹270."
      },
      {
        "q": "A buyer asks for your UPI PIN to release a ₹600 payment. What should you do?",
        "o": [
          "Share the PIN privately with the buyer",
          "Stop and decline the request",
          "Enter it because you are the seller"
        ],
        "a": 1,
        "why": "NPCI says a PIN is not needed to receive money. A request to enter it to receive is a warning sign."
      },
      {
        "q": "Which is the useful evidence that the ₹600 arrived?",
        "o": [
          "A screenshot sent by the buyer",
          "A pending outgoing approval screen",
          "Confirmed incoming activity in your own app"
        ],
        "a": 2,
        "why": "Use the records you can access yourself. A sender’s image is not proof of a receipt."
      },
      {
        "q": "What does an outgoing ₹600 payment request ask you to do?",
        "o": [
          "Send ₹600 if you approve it",
          "Collect ₹600 when you approve it",
          "Check your balance without moving money"
        ],
        "a": 0,
        "why": "A payment request is an instruction to pay when authorised."
      },
      {
        "q": "How should you find support after a suspicious request?",
        "o": [
          "Call the number a stranger sent",
          "Use the app or the provider’s official site",
          "Give the stranger your PIN for verification"
        ],
        "a": 1,
        "why": "A verified support channel is independent of the suspicious message."
      },
      {
        "q": "Your payment history says pending. What should you do with the item?",
        "o": [
          "Hand it over because the buyer has a screenshot",
          "Make the buyer pay twice immediately",
          "Hold it and check the status first"
        ],
        "a": 2,
        "why": "A pending status has not confirmed receipt. Check before transferring the item or asking for a second payment."
      },
      {
        "q": "The item works, the app shows the agreed amount and the seller’s verified details. What can Amrita do if she wants the item?",
        "o": [
          "Approve every future request from this seller",
          "Pay a second time to prove receipt",
          "Proceed with that payment"
        ],
        "a": 2,
        "why": "The checks apply to this one intended payment."
      },
      {
        "q": "An unexplained payee appears before approval. Which decision fits now?",
        "o": [
          "Verify before sending",
          "Proceed because the headset works",
          "Approve to identify the seller afterward"
        ],
        "a": 0,
        "why": "The condition of the item does not verify the account that receives the money."
      },
      {
        "q": "What changes the decision to stop in Amrita’s example?",
        "o": [
          "She tested both sides of the headset",
          "A refund QR asks her to approve an outgoing payment",
          "The verified price is ₹1,400"
        ],
        "a": 1,
        "why": "An outgoing payment cannot release an incoming refund."
      },
      {
        "q": "If suspicious money has already left, what is a useful first step?",
        "o": [
          "Send another payment to reverse it",
          "Post the PIN publicly with the receipt",
          "Save the reference and contact official bank or app support"
        ],
        "a": 2,
        "why": "Records help the official support team investigate without exposing authorisation details."
      },
      {
        "q": "When is it acceptable to skip recipient verification?",
        "o": [
          "Never simply because the seller is rushing you",
          "When the seller says another buyer is waiting",
          "Whenever the price is under ₹1,500"
        ],
        "a": 0,
        "why": "Pressure and purchase size do not show where the money will go."
      },
      {
        "q": "Two amounts on the same page are ₹300 and ₹3,000. Which proves what you approve?",
        "o": [
          "The lower number in the chat",
          "The amount on the final payment instruction",
          "The number in the item title"
        ],
        "a": 1,
        "why": "Compare the final instruction with the agreed amount before approving."
      },
      {
        "q": "Which detail most directly distinguishes sending from receiving?",
        "o": [
          "Whether the QR has a logo",
          "Whether the amount uses ₹",
          "Whether the instruction moves money out of your account"
        ],
        "a": 2,
        "why": "Transaction direction is independent of branding and currency."
      },
      {
        "q": "The buyer’s name differs from the incoming payment record. What is sensible before handing over the item?",
        "o": [
          "Match the amount and reference to this sale using your own app",
          "Assume any incoming payment is theirs",
          "Accept a second outgoing request"
        ],
        "a": 0,
        "why": "Verify that the confirmed transaction corresponds to the actual sale."
      },
      {
        "q": "A seller offers a ₹100 discount but the final screen still shows the old price. What should you do?",
        "o": [
          "Approve and treat the chat discount as already applied",
          "Cancel and verify the final price",
          "Enter the PIN and adjust the amount after"
        ],
        "a": 1,
        "why": "What you authorise on the payment screen controls the actual transfer."
      },
      {
        "q": "Why shouldn’t you approve a small outgoing amount merely to test a refund?",
        "o": [
          "UPI refuses to process small amounts",
          "A test always turns into a duplicate",
          "It can send your money regardless of its size"
        ],
        "a": 2,
        "why": "A small outgoing transaction is still a payment, not a receipt."
      }
    ]
  },
  "brazil-pix-installments": {
    "lessons": [
      {
        "n": 1,
        "title": "Translate the two price tags",
        "shape": "Applied practice",
        "body": "<p><strong>Learning objective:</strong> Calculate the total difference between an upfront Pix price and a card installment offer.</p><h3>Read both offers</h3><p>At checkout in Brazil you might see a price for Pix à vista (paid upfront) next to a card offer in parcelas (installments). Pix is Brazil’s instant payment system. In these exercises, paying via Pix means the full quoted price leaves your account now. The card offers are separate, fictional merchant terms. Read both totals for the same item, including any required delivery charge. Ask when the first payment is due and whether any deposit or other charge is already included in the listed installment schedule.</p>\n<h3>Calculate the offer total</h3><p>The calculation is the number of payments multiplied by each payment’s amount, plus any separate deposit or charge. If payments are unequal, add them individually. The total tells you what the item costs under that offer. An ad can say sem juros, meaning no interest, and still show a higher total than a separate discounted Pix price. Comparing actual amounts tells you how much extra you would spend. It does not prove that the difference is an interest charge. This course assumes the card bills are paid as scheduled. Carrying a balance under separate card terms can change the cost.</p>\n<h3>Work it through</h3><p>Luana needs a desk chair. A shop advertises R$540 via Pix or six card installments of R$100. Both include delivery. The card total is 6 × R$100 = R$600. The extra cost compared with Pix is R$600 − R$540 = R$60. That R$60 is about 11.1% of the upfront price, calculated by dividing 60 by 540. It is the difference between the listed prices, not an annual interest rate. Luana can write ‘price R$540 now’ on one line and ‘price R$600 over six due dates’ on the other. Neither line yet tells her what cash is free for the purchase.</p>\n<h3>Check the plan against real life</h3><p>To compare an ad with the final checkout, note the advertised price, delivery and any pickup condition. Suppose another store lists R$515 via Pix plus R$35 delivery. The delivered price is R$550. Luana’s R$540 offer with delivery included is R$10 cheaper, even though R$515 was the smaller number in the advert. If she can pick up the R$515 chair at no additional cost, the comparison changes. Use the way she will actually get the chair.</p><p>Before accepting the card schedule, confirm whether it will appear as one purchase with a series of bills and write down the amounts on the actual due dates. A clear total lets you compare stores. A clear schedule lets you decide when to allocate cash. Keep the written quote or receipt so the numbers you planned with can be checked afterwards. Both are especially useful if a merchant uses a per-payment price in a larger font than the total.</p>\n<h3>Try a second checkout</h3><p>A fictional store offers R$420 via Pix or a R$60 deposit plus four installments of R$100. Write down the two totals, then circle the money due immediately. The card offer totals R$460 and adds R$40 to the Pix price. The deposit is R$60 today. If the store says the deposit counts as the first installment, ask for the exact schedule and recalculate. Even when someone says the purchase is cheap ‘per month,’ check the entire cost and the dates before committing.</p>\n<h3>Takeaway</h3><p>Calculate total cost first. Write the dates and amounts separately so you can check affordability next.</p><p class=\"lesson-source\"><strong>Official sources:</strong> <a href=\"https://www.bcb.gov.br/meubc/faqs/s/pix\" target=\"_blank\" rel=\"noopener noreferrer\">Banco Central do Brasil · Pix FAQs</a></p>",
        "quiz": [
          {
            "q": "Six card installments of R$100 without a deposit cost how much?",
            "o": [
              "R$600",
              "R$100",
              "R$540"
            ],
            "a": 0,
            "why": "Six payments of R$100 add up to R$600."
          },
          {
            "q": "Pix is R$540 and the card total is R$600. What is the extra card cost?",
            "o": [
              "R$100",
              "R$60",
              "R$1,140"
            ],
            "a": 1,
            "why": "Subtract the upfront price from the card total: R$600 − R$540 = R$60."
          },
          {
            "q": "What does sem juros on a card offer fail to establish by itself?",
            "o": [
              "How to multiply six identical payments",
              "Whether an upfront price is paid upfront",
              "Whether the card total equals a separate Pix price"
            ],
            "a": 2,
            "why": "A separate discount can produce a different price even when no installment interest is listed."
          },
          {
            "q": "What is due immediately in the deposit example?",
            "o": [
              "R$60 under the stated card schedule",
              "R$460 under the stated card schedule",
              "Nothing under either schedule"
            ],
            "a": 0,
            "why": "The example requires a separate R$60 deposit today. The four payments come later."
          },
          {
            "q": "Which comparison is fair?",
            "o": [
              "One monthly payment against the full Pix price",
              "Same item and delivery terms, comparing all required payments",
              "Two different products without delivery charges"
            ],
            "a": 1,
            "why": "A like-for-like comparison includes the costs needed to receive the same item."
          }
        ]
      },
      {
        "n": 2,
        "title": "Check the month each payment lands",
        "shape": "Applied practice",
        "body": "<p><strong>Learning objective:</strong> Schedule upfront and installment payments alongside essentials and existing commitments.</p><h3>Take a snapshot with dates</h3><p>A cash-flow plan uses when money is actually available. Start with cash you have, add take-home income only when expected to clear, and subtract what is due before the next deposit. Protect money already needed for transport, food, bills or existing installments. The balance in an app is not the amount available for shopping if some of it already has a job. Use at least the full installment period for this comparison. A later payment may land in a month with smaller income or a larger bill.</p>\n<h3>Work it through</h3><p>Luana has R$780 today. R$280 is set aside for obligations due before her next deposit and R$100 is a buffer she wants to preserve. That leaves R$400 (780 − 280 − 100), so a R$540 Pix payment falls R$140 short of what she can spend responsibly today. The card offer has six R$100 bills starting next month. After essentials and prior commitments, Luana expects R$130, R$75, R$150, R$110, R$160 and R$130 free on those due dates. She subtracts R$100 each month and gets +R$30, −R$25, +R$50, +R$10, +R$60 and +R$30.</p>\n<h3>A low month can change the choice</h3><p>Look at the second due date. If Luana keeps the first month’s R$30 surplus available, she can use R$25 of it to bridge the second-month shortfall and still have R$5 of that surplus. If the first surplus is already promised to something else, or expected income is uncertain, then that bridge does not exist. Check which day an expected deposit and a card bill occur. A payment due on the 8th cannot safely rely on income arriving on the 15th unless money is already set aside. Monthly totals hide that timing problem.</p>\n<h3>Check the plan against real life</h3><p>Make the comparison on paper instead of relying on a bank balance that changes while you shop. Draw one row per due date. For each, list funds available by that date, other commitments, the new payment and cash remaining. Carry leftover funds into the next row only if you intend to keep them for that payment. This makes it possible to spot a shortfall even when your total income across all six months seems large enough.</p><p>Remember the three kinds of uncertainty in that table: what a payment actually costs, what day it is due, and what income will have cleared. Ask the seller or card issuer about the first two before agreeing. Use conservative income figures for the third. If a relative says they might reimburse you, add that amount only when it arrives. You may still choose installments, but the decision will rest on money you can identify rather than on a promise.</p>\n<h3>Try the pressure test</h3><p>Suppose the first month’s spare cash is only R$115 instead of R$130. After the R$100 card payment it leaves R$15. Month two still needs an extra R$25, so the gap is R$10. Write a plan for the gap that doesn’t use essential money or assume an unconfirmed deposit. Waiting, picking a lower-priced chair or reviewing a different payment schedule can be credible answers. The checkout is one moment. The commitment lasts until the last due date.</p>\n<h3>Takeaway</h3><p>The cheapest total and the affordable schedule can point in different directions. Check the weakest due date before buying.</p><p class=\"lesson-source\"><strong>Official sources:</strong> <a href=\"https://www.bcb.gov.br/meubc/faqs/s/pix\" target=\"_blank\" rel=\"noopener noreferrer\">Banco Central do Brasil · Pix FAQs</a></p>",
        "quiz": [
          {
            "q": "R$780 less R$280 obligations and a R$100 buffer leaves how much free?",
            "o": [
              "R$500",
              "R$400",
              "R$680"
            ],
            "a": 1,
            "why": "Subtract both committed obligations and the buffer: 780 − 280 − 100 = 400."
          },
          {
            "q": "R$75 is free on a R$100 due date. How much is missing?",
            "o": [
              "R$75",
              "R$175",
              "R$25"
            ],
            "a": 2,
            "why": "The bill requires R$25 more than that date’s free cash."
          },
          {
            "q": "What could cover a R$25 gap without borrowing in the original case?",
            "o": [
              "R$25 genuinely saved from the previous R$30 surplus",
              "Income received after the payment is due",
              "The quoted Pix discount on a different purchase"
            ],
            "a": 0,
            "why": "An earlier surplus can bridge the gap only if it has actually been kept for the due date."
          },
          {
            "q": "Why check the exact dates?",
            "o": [
              "Installments all become due on payday",
              "A later deposit cannot pay an earlier bill without money already available",
              "The most expensive month always has the longest calendar"
            ],
            "a": 1,
            "why": "Due dates and income dates can be out of order even within one month."
          },
          {
            "q": "After a first-month surplus of R$15, how much of a R$25 shortfall remains?",
            "o": [
              "R$15",
              "R$40",
              "R$10"
            ],
            "a": 2,
            "why": "R$25 − R$15 leaves R$10 to cover."
          }
        ]
      },
      {
        "n": 3,
        "title": "Choose, defer or find another offer",
        "shape": "Applied practice",
        "body": "<p><strong>Learning objective:</strong> Make one purchase decision supported by the total price and all relevant due dates.</p><h3>Compare with waiting</h3><p>Choosing between two checkout buttons can make both feel inevitable. Add a third choice: wait, borrow the item with permission, repair what you have, shop for a cheaper alternative or do without. Check whether delay has a real cost. If something is needed for study or work, set the date when it becomes necessary, then see whether waiting until a deposit clears is still practical. Buying today only because a countdown is visible does not make an option affordable.</p>\n<h3>Work it through</h3><p>Luana finds another chair at R$480 via Pix, with the same delivery terms. It costs R$60 less than the first Pix offer and R$120 less than the original card total. She still has only R$400 free today. She expects a confirmed deposit in five days and can wait a week for the chair. If an extra R$90 from that deposit really remains after obligations, she will have R$490 free. R$480 then fits with R$10 left in free cash and her existing R$100 buffer protected. If the deposit is delayed or the price changes, she runs the comparison again.</p>\n<h3>Stack existing promises</h3><p>An affordable installment today can become unaffordable when you add another one. Put all payments due in the same month in one list, even if they are for different shops. For example, two prior bills of R$45 and R$35 plus a new R$75 payment use R$155 in that month. A cash allowance of R$140 before installments would fall R$15 short. If you already subtracted the earlier bills when computing free cash, don’t deduct them again. To avoid double-counting, write ‘cash before installments’ or ‘cash after existing installments’ on your worksheet.</p>\n<h3>Check the plan against real life</h3><p>Practise explaining your choice to a friend without using the words ‘cheaper’ or ‘only.’ Say how much you will spend in total, what leaves today and the first date that could be tight. If you cannot explain those three things, go back to the comparison. This works even when the price difference is small. You can make a reasoned choice to pay a little more for timing if the schedule genuinely fits and you value receiving the item sooner.</p><p>When one option fails today, find out exactly how far it fails. An R$80 gap may be manageable after a known pay date, while a new recurring payment may crowd out several existing bills. Conversely, an upfront payment can be a bad plan if it would leave a necessary trip or repair unfunded. The best decision in this course follows what the money is already needed for and when, not a universal rule about a payment method.</p>\n<h3>Try the purchase memo</h3><p>Write three lines for a fictional phone repair. The offer is R$300 via Pix or four payments of R$82. You have R$310 free now with essentials and buffer protected, but one future due date has only R$60 free. Write the two totals (R$300 and R$328), the weakest date (R$22 short before any genuine rollover), and the choice you would make. If both offers solve the repair and you need it now, the example’s Pix price fits and saves R$28. Change today’s free amount to R$290 and reassess. The lower price is now R$10 beyond today’s free cash.</p>\n<h3>Takeaway</h3><p>Write a decision you can explain using the full price, weakest due date and fallback if the numbers change.</p><p class=\"lesson-source\"><strong>Official sources:</strong> <a href=\"https://www.bcb.gov.br/meubc/faqs/s/pix\" target=\"_blank\" rel=\"noopener noreferrer\">Banco Central do Brasil · Pix FAQs</a></p>",
        "quiz": [
          {
            "q": "What does R$480 via Pix save against R$600 in card installments?",
            "o": [
              "R$60",
              "R$10",
              "R$120"
            ],
            "a": 2,
            "why": "R$600 − R$480 = R$120 for the stated offers."
          },
          {
            "q": "R$490 is free after the deposit. What remains after paying R$480?",
            "o": [
              "R$10",
              "R$90",
              "R$110"
            ],
            "a": 0,
            "why": "R$490 minus R$480 is R$10. The separate buffer is already protected."
          },
          {
            "q": "R$45, R$35 and R$75 are due in the same month. What is their total?",
            "o": [
              "R$120",
              "R$155",
              "R$135"
            ],
            "a": 1,
            "why": "Add the three scheduled commitments: 45 + 35 + 75 = 155."
          },
          {
            "q": "Why recalculate if a deposit gets delayed?",
            "o": [
              "A late deposit always raises the quoted Pix price",
              "A delay turns installments into a discount",
              "The balance before a payment date may change"
            ],
            "a": 2,
            "why": "A plan is only as reliable as the timing and amounts it assumes."
          },
          {
            "q": "Four payments of R$82 cost how much more than R$300 upfront?",
            "o": [
              "R$28",
              "R$22",
              "R$82"
            ],
            "a": 0,
            "why": "Four payments total R$328, R$28 more than R$300."
          }
        ]
      }
    ],
    "exam": [
      {
        "q": "Six card installments of R$100 without a deposit cost how much?",
        "o": [
          "R$600",
          "R$100",
          "R$540"
        ],
        "a": 0,
        "why": "Six payments of R$100 add up to R$600."
      },
      {
        "q": "Pix is R$540 and the card total is R$600. What is the extra card cost?",
        "o": [
          "R$100",
          "R$60",
          "R$1,140"
        ],
        "a": 1,
        "why": "Subtract the upfront price from the card total: R$600 − R$540 = R$60."
      },
      {
        "q": "What does sem juros on a card offer fail to establish by itself?",
        "o": [
          "How to multiply six identical payments",
          "Whether an upfront price is paid upfront",
          "Whether the card total equals a separate Pix price"
        ],
        "a": 2,
        "why": "A separate discount can produce a different price even when no installment interest is listed."
      },
      {
        "q": "What is due immediately in the deposit example?",
        "o": [
          "R$60 under the stated card schedule",
          "R$460 under the stated card schedule",
          "Nothing under either schedule"
        ],
        "a": 0,
        "why": "The example requires a separate R$60 deposit today. The four payments come later."
      },
      {
        "q": "Which comparison is fair?",
        "o": [
          "One monthly payment against the full Pix price",
          "Same item and delivery terms, comparing all required payments",
          "Two different products without delivery charges"
        ],
        "a": 1,
        "why": "A like-for-like comparison includes the costs needed to receive the same item."
      },
      {
        "q": "R$780 less R$280 obligations and a R$100 buffer leaves how much free?",
        "o": [
          "R$500",
          "R$400",
          "R$680"
        ],
        "a": 1,
        "why": "Subtract both committed obligations and the buffer: 780 − 280 − 100 = 400."
      },
      {
        "q": "R$75 is free on a R$100 due date. How much is missing?",
        "o": [
          "R$75",
          "R$175",
          "R$25"
        ],
        "a": 2,
        "why": "The bill requires R$25 more than that date’s free cash."
      },
      {
        "q": "What could cover a R$25 gap without borrowing in the original case?",
        "o": [
          "R$25 genuinely saved from the previous R$30 surplus",
          "Income received after the payment is due",
          "The quoted Pix discount on a different purchase"
        ],
        "a": 0,
        "why": "An earlier surplus can bridge the gap only if it has actually been kept for the due date."
      },
      {
        "q": "Why check the exact dates?",
        "o": [
          "Installments all become due on payday",
          "A later deposit cannot pay an earlier bill without money already available",
          "The most expensive month always has the longest calendar"
        ],
        "a": 1,
        "why": "Due dates and income dates can be out of order even within one month."
      },
      {
        "q": "After a first-month surplus of R$15, how much of a R$25 shortfall remains?",
        "o": [
          "R$15",
          "R$40",
          "R$10"
        ],
        "a": 2,
        "why": "R$25 − R$15 leaves R$10 to cover."
      },
      {
        "q": "What does R$480 via Pix save against R$600 in card installments?",
        "o": [
          "R$60",
          "R$10",
          "R$120"
        ],
        "a": 2,
        "why": "R$600 − R$480 = R$120 for the stated offers."
      },
      {
        "q": "R$490 is free after the deposit. What remains after paying R$480?",
        "o": [
          "R$10",
          "R$90",
          "R$110"
        ],
        "a": 0,
        "why": "R$490 minus R$480 is R$10. The separate buffer is already protected."
      },
      {
        "q": "R$45, R$35 and R$75 are due in the same month. What is their total?",
        "o": [
          "R$120",
          "R$155",
          "R$135"
        ],
        "a": 1,
        "why": "Add the three scheduled commitments: 45 + 35 + 75 = 155."
      },
      {
        "q": "Why recalculate if a deposit gets delayed?",
        "o": [
          "A late deposit always raises the quoted Pix price",
          "A delay turns installments into a discount",
          "The balance before a payment date may change"
        ],
        "a": 2,
        "why": "A plan is only as reliable as the timing and amounts it assumes."
      },
      {
        "q": "Four payments of R$82 cost how much more than R$300 upfront?",
        "o": [
          "R$28",
          "R$22",
          "R$82"
        ],
        "a": 0,
        "why": "Four payments total R$328, R$28 more than R$300."
      },
      {
        "q": "A card offer has a R$30 deposit and five R$70 payments. What is the total?",
        "o": [
          "R$350",
          "R$380",
          "R$500"
        ],
        "a": 1,
        "why": "Add the R$30 deposit to 5 × R$70."
      },
      {
        "q": "A R$55 bill is due tomorrow and R$50 is free today. A paycheck clears next week. What is the current gap?",
        "o": [
          "R$0",
          "R$55",
          "R$5"
        ],
        "a": 2,
        "why": "The later paycheck cannot cover tomorrow’s date unless you have another source of funds."
      },
      {
        "q": "A R$400 chair is reduced to R$360 via Pix. How many reais does the discount save?",
        "o": [
          "R$40",
          "R$360",
          "R$10"
        ],
        "a": 0,
        "why": "Subtract R$360 from the displayed R$400 comparison price."
      },
      {
        "q": "You budgeted R$80 free after all existing card payments. A new R$65 installment is due in that same period. What remains?",
        "o": [
          "R$80",
          "R$15",
          "R$145"
        ],
        "a": 1,
        "why": "Since the older payments were already included, subtract only the new R$65."
      },
      {
        "q": "Which fact describes Pix in the course scenario?",
        "o": [
          "It is the shop’s six-payment card schedule",
          "It guarantees every store’s lowest price",
          "It is the instant payment method used for the quoted upfront offer"
        ],
        "a": 2,
        "why": "The example uses Pix for a single upfront payment. The shop sets the quoted prices."
      }
    ]
  },
  "england-first-payslip": {
    "lessons": [
      {
        "n": 1,
        "title": "Read the payslip in order",
        "shape": "Applied practice",
        "body": "<p><strong>Learning objective:</strong> Find the pay period, paid hours, gross pay, deductions and net pay.</p><h3>Start with the dates</h3><p>A payslip is a record of pay for a period. Separate the dates covered from the day the money arrives. A Friday shift after the period ends can belong on a later slip. Before checking amounts, circle the pay period and locate hours that belong to it. Then check your name and that the payment in your bank record is for this particular job and payday. Keep the slip and your own shift records somewhere private because they may contain personal data.</p>\n<h3>What the terms mean in England</h3><p>GOV.UK explains that employers provide payslips to employees and workers on or before payday. Payslips include earnings before and after deductions, deductions that change with pay, and the number of hours when pay varies with time worked. Gross pay is what you earned before deductions. Net pay is what remains after them. A deduction might be labelled income tax or National Insurance. Use the description and amount printed on your slip. The exercise uses given deductions to practise reconciliation. It does not calculate tax or National Insurance rates, and the figures are not a prediction for your own job.</p>\n<h3>Work it through</h3><p>Ellis starts an hourly job in England and gets a fictional slip covering one pay period. It lists 24 paid hours at £14.50 an hour, £348.00 gross pay, £16.00 income tax, £8.00 National Insurance, and £324.00 net pay. The £24.00 of deductions is the sum of £16.00 and £8.00. Check the two steps separately. First, 24 × £14.50 = £348.00. Second, £348.00 − £24.00 = £324.00. The bank entry is £324.00. That agrees with the printed net amount. It still leaves one check to do: do Ellis’s actual hours agree with the 24 hours printed?</p>\n<h3>Check the plan against real life</h3><p>Write the reconciliation in two rows. On the first, note ‘paid hours × hourly rate’ and compare your result with gross pay. On the second, write the gross figure and subtract each listed deduction. Compare that answer with net pay. Then compare with a payment record for the same period. Keep the original numbers visible so you can tell whether the mismatch starts before deductions, inside the deduction calculation or at the point where the money arrives.</p><p>A pay statement can include totals for the tax year as well as amounts for the current period. If you compare a year-to-date line with a single payment, they are likely to differ because you are comparing different spans of time. Label those columns before copying a number. If your slip has more than one rate for different shifts, calculate each group separately and add the subtotals. The one-rate example here shows the checking order, not every way a slip can be laid out.</p>\n<h3>Try a small reconciliation</h3><p>A different slip shows 17 paid hours at £14.00, with example deductions of £11.00 and £7.00. Predict gross and net, then compare against a displayed bank credit of £220.00. Gross is £238.00 and the deductions total £18.00. Net is £220.00, matching the bank credit. If the bank shows £210.00, compare the payment reference and date first, then ask payroll to help resolve the £10 difference. Cross-checking one number is easier than writing a message that says only ‘my pay looks wrong.’</p>\n<h3>Takeaway</h3><p>Check dates, then hours and gross pay, then deductions and net pay. Check the bank deposit last.</p><p class=\"lesson-source\"><strong>Official sources:</strong> <a href=\"https://www.gov.uk/payslips\" target=\"_blank\" rel=\"noopener noreferrer\">GOV.UK · Payslips and employee rights</a> · <a href=\"https://www.gov.uk/running-payroll/payslips\" target=\"_blank\" rel=\"noopener noreferrer\">GOV.UK · What employers include on payslips</a></p>",
        "quiz": [
          {
            "q": "What should Ellis check before deciding a shift is missing?",
            "o": [
              "The dates covered by the payslip",
              "The name of the bank’s app",
              "Whether the next month has five Fridays"
            ],
            "a": 0,
            "why": "A shift outside the current pay period may belong to a later payslip."
          },
          {
            "q": "What is gross pay for 24 hours at £14.50?",
            "o": [
              "£324.00",
              "£348.00",
              "£372.00"
            ],
            "a": 1,
            "why": "Multiply 24 paid hours by £14.50."
          },
          {
            "q": "What do £16.00 and £8.00 of deductions add up to?",
            "o": [
              "£8.00",
              "£32.00",
              "£24.00"
            ],
            "a": 2,
            "why": "Add the two separate deductions."
          },
          {
            "q": "Which figure should match the single deposit in Ellis’s example?",
            "o": [
              "£324.00 net pay",
              "£348.00 gross pay",
              "£24.00 deductions"
            ],
            "a": 0,
            "why": "The deposit corresponds to earnings after the stated deductions in this example."
          },
          {
            "q": "When does GOV.UK say payslips should be provided?",
            "o": [
              "Only at the end of the tax year",
              "On or before payday",
              "Only if the bank deposit is wrong"
            ],
            "a": 1,
            "why": "GOV.UK says employees and workers receive them on or before payday."
          }
        ]
      },
      {
        "n": 2,
        "title": "Check the hours against your own records",
        "shape": "Applied practice",
        "body": "<p><strong>Learning objective:</strong> Identify a mismatch that a correctly added payslip can still contain.</p><h3>Use records that describe what happened</h3><p>Compare the slip with your recorded start and finish times and any breaks recorded as unpaid. A planned roster is a good starting point. It can miss a swap, a late finish or an approved change. Use the timesheet or clocking record where available and check which shift the record refers to. Keep your own notes of dates and approved changes. Do not assume a break is unpaid just because there is a gap in a roster. In this exercise the unpaid break length is stated explicitly.</p>\n<h3>Work it through</h3><p>Ellis’s approved timesheet shows four shifts of 6 hours 45 minutes each, with one 15-minute unpaid break per shift. Each shift counts for 6 hours 30 minutes of paid work. Four shifts at 6.5 hours each give 26 paid hours. At £14.50 per hour, Ellis expects £377.00 gross for the period. The slip lists 24 hours and £348.00 gross, a difference of two hours and £29.00 gross. Its internal calculation is correct because 24 × £14.50 really is £348.00. The mismatch is between the hours recorded on the slip and the hours supported by the timesheet.</p>\n<h3>Keep gross and take-home separate</h3><p>If payroll confirms two missing hours, the missing gross amount is £29.00. The extra take-home amount may differ if deductions are recalculated. Do not add the entire £29.00 to the existing net pay and present that sum as what must appear in your bank account. Ask for the corrected payslip and check it again from the beginning. If a colleague has a different deduction figure, it does not prove an error on your slip. Your own printed figures and the explanation of each deduction are the evidence to review.</p>\n<h3>Check the plan against real life</h3><p>When reconstructing a shift, do the time arithmetic before converting to decimal hours. Fifteen minutes is a quarter of an hour, so 6 hours 15 minutes becomes 6.25 hours. It does not become 6.15 hours. At £14 an hour, the quarter hour is £3.50 gross. This is why rounded figures copied by eye can generate plausible but incorrect amounts when you multiply them across multiple shifts.</p><p>Give the employer the same version of the time data you used. If your notes say you started early but the roster shows a later time, include the actual recorded start and the approved change if you have one. Separate what the records show from what you are asking payroll to confirm. A correction may be straightforward once both people are looking at the same period, rate and shift details.</p>\n<h3>Try the clock calculation</h3><p>You logged two shifts from 09:00 to 15:45, each with a 30-minute unpaid break. The total paid hours are 12 hours 30 minutes because 6 hours 45 minutes minus 30 minutes gives 6 hours 15 minutes per shift. At £14.00, gross should be £175.00 for those shifts. If the slip lists 12 paid hours at the stated rate and gross £168.00, the mismatch is half an hour and £7.00 gross. If the payslip includes several shifts, repeat this calculation for each and total them only after confirming the dates.</p>\n<h3>Takeaway</h3><p>A payslip can add up correctly with the wrong input. Check hours against your records before you decide which amount is off.</p><p class=\"lesson-source\"><strong>Official sources:</strong> <a href=\"https://www.gov.uk/payslips\" target=\"_blank\" rel=\"noopener noreferrer\">GOV.UK · Payslips and employee rights</a> · <a href=\"https://www.gov.uk/running-payroll/payslips\" target=\"_blank\" rel=\"noopener noreferrer\">GOV.UK · What employers include on payslips</a></p>",
        "quiz": [
          {
            "q": "How many paid hours does one 6 h 45 min shift with a 15-minute unpaid break include?",
            "o": [
              "6.25 hours",
              "6.5 hours",
              "6.75 hours"
            ],
            "a": 1,
            "why": "The paid time is 6 hours 30 minutes. Half an hour is 0.5 hour."
          },
          {
            "q": "How many paid hours are in Ellis’s four shifts?",
            "o": [
              "24",
              "27",
              "26"
            ],
            "a": 2,
            "why": "Four shifts times 6.5 paid hours gives 26."
          },
          {
            "q": "What gross pay do 26 hours at £14.50 produce?",
            "o": [
              "£377.00",
              "£348.00",
              "£353.00"
            ],
            "a": 0,
            "why": "26 × £14.50 = £377.00 before deductions."
          },
          {
            "q": "What is the gross difference from the 24-hour slip?",
            "o": [
              "£24.00",
              "£29.00",
              "£2.00"
            ],
            "a": 1,
            "why": "The missing two hours are £29.00 at the example rate."
          },
          {
            "q": "Why might the take-home correction differ from £29.00?",
            "o": [
              "The missing hours become unpaid when corrected",
              "The original maths fixes the shift record",
              "The corrected gross pay can change the deductions"
            ],
            "a": 2,
            "why": "Gross pay and net pay are different. Recheck deductions on the corrected slip."
          }
        ]
      },
      {
        "n": 3,
        "title": "Ask payroll a question they can answer",
        "shape": "Applied practice",
        "body": "<p><strong>Learning objective:</strong> Document the mismatch, ask for the calculation, and check any correction.</p><h3>Name one issue at a time</h3><p>If hours are the issue, send the pay period, slip hours, your recorded hours, and where the records differ. If a deduction is the issue, name its label and amount and ask how it was calculated. If the bank amount is the issue, state the net amount on the slip and the amount and date you received. Avoid sending a full bank statement when the relevant payment and a redacted record will do. Use the employer’s usual payroll or manager contact.</p>\n<h3>Work it through</h3><p>Ellis could write: ‘Could you help me check the paid hours on my payslip for this period? It shows 24 hours at £14.50 (£348.00 gross). My timesheet shows four shifts of 6.5 paid hours, or 26 hours (£377.00 gross). Could you confirm which shifts were included and whether two paid hours should appear on this slip or the next one?’ This message lets the employer find the exact payment and reply with a breakdown instead of guessing which shift Ellis means.</p>\n<h3>Record the answer</h3><p>If payroll says a qualifying shift landed after the cut-off, ask which future payslip should include it and check that slip when it arrives. If they say a number was recorded incorrectly, ask when the correction will appear and what documents to expect. If they explain an unfamiliar deduction, record its label, purpose and how to check it in the future. If the answer contradicts your timesheet, send the relevant record and ask which specific entry differs. Keep the original slip so you can see exactly what changed.</p>\n<h3>Check the plan against real life</h3><p>A good follow-up is a checkable next step. Write down the date you asked, the person or team who replied and the exact slip where they expect the correction. When that slip arrives, look for the additional hours or adjustment and compare its gross value with your record. If it appears along with the next month’s normal pay, keep the two items separate so you do not mistake the correction for a new recurring rate.</p><p>You can also make a quick personal record for each pay period: dates, paid hours, gross, deduction total, net, and deposit. Highlight any difference with a single sentence, rather than relying on memory. If everything reconciles, the record still helps you estimate your future pay for a similar roster. Keep it private, and remove unrelated information when sending a query.</p>\n<h3>Try the message</h3><p>On Sam’s fictional slip, the correct hours and rate produce £260.00 gross. Deductions listed are £12.00 and £6.00. Net should therefore be £242.00, but the slip displays £232.00 and the bank entry matches the slip. Write a two-sentence query. A useful answer names the pay period and asks payroll to reconcile a £10.00 difference between the stated deductions and net. Don’t guess that tax caused it. The listed numbers are enough to point out the mismatch without concluding why it happened.</p>\n<h3>Takeaway</h3><p>A useful payroll question names the period, the conflicting figures and the action you are asking for.</p><p class=\"lesson-source\"><strong>Official sources:</strong> <a href=\"https://www.gov.uk/payslips\" target=\"_blank\" rel=\"noopener noreferrer\">GOV.UK · Payslips and employee rights</a> · <a href=\"https://www.gov.uk/running-payroll/payslips\" target=\"_blank\" rel=\"noopener noreferrer\">GOV.UK · What employers include on payslips</a></p>",
        "quiz": [
          {
            "q": "Which evidence makes an hours query useful?",
            "o": [
              "A colleague’s bank balance",
              "Only the amount you expected to spend",
              "The pay period, slip hours and matching shift records"
            ],
            "a": 2,
            "why": "The employer can identify the pay period and see which records disagree."
          },
          {
            "q": "£260.00 gross minus £12.00 and £6.00 leaves what?",
            "o": [
              "£242.00",
              "£232.00",
              "£254.00"
            ],
            "a": 0,
            "why": "Total deductions are £18.00, so net is £242.00 on the listed figures."
          },
          {
            "q": "If the displayed net is £232.00, how large is the inconsistency?",
            "o": [
              "£18.00",
              "£10.00",
              "£28.00"
            ],
            "a": 1,
            "why": "Subtract the displayed net from the £242.00 implied by the figures."
          },
          {
            "q": "Payroll says a shift will be paid in the next period. What should you ask?",
            "o": [
              "For all colleagues’ payslips",
              "For the same shift to be paid twice",
              "Which future payslip will show it"
            ],
            "a": 2,
            "why": "A specific period lets you check the promised payment later."
          },
          {
            "q": "Which question is best for an unfamiliar deduction?",
            "o": [
              "What is this listed deduction for and how was it calculated?",
              "Can you send me everyone else’s deductions?",
              "Can you remove all deductions immediately?"
            ],
            "a": 0,
            "why": "Name the specific line so payroll can explain it."
          }
        ]
      }
    ],
    "exam": [
      {
        "q": "What should Ellis check before deciding a shift is missing?",
        "o": [
          "The dates covered by the payslip",
          "The name of the bank’s app",
          "Whether the next month has five Fridays"
        ],
        "a": 0,
        "why": "A shift outside the current pay period may belong to a later payslip."
      },
      {
        "q": "What is gross pay for 24 hours at £14.50?",
        "o": [
          "£324.00",
          "£348.00",
          "£372.00"
        ],
        "a": 1,
        "why": "Multiply 24 paid hours by £14.50."
      },
      {
        "q": "What do £16.00 and £8.00 of deductions add up to?",
        "o": [
          "£8.00",
          "£32.00",
          "£24.00"
        ],
        "a": 2,
        "why": "Add the two separate deductions."
      },
      {
        "q": "Which figure should match the single deposit in Ellis’s example?",
        "o": [
          "£324.00 net pay",
          "£348.00 gross pay",
          "£24.00 deductions"
        ],
        "a": 0,
        "why": "The deposit corresponds to earnings after the stated deductions in this example."
      },
      {
        "q": "When does GOV.UK say payslips should be provided?",
        "o": [
          "Only at the end of the tax year",
          "On or before payday",
          "Only if the bank deposit is wrong"
        ],
        "a": 1,
        "why": "GOV.UK says employees and workers receive them on or before payday."
      },
      {
        "q": "How many paid hours does one 6 h 45 min shift with a 15-minute unpaid break include?",
        "o": [
          "6.25 hours",
          "6.5 hours",
          "6.75 hours"
        ],
        "a": 1,
        "why": "The paid time is 6 hours 30 minutes. Half an hour is 0.5 hour."
      },
      {
        "q": "How many paid hours are in Ellis’s four shifts?",
        "o": [
          "24",
          "27",
          "26"
        ],
        "a": 2,
        "why": "Four shifts times 6.5 paid hours gives 26."
      },
      {
        "q": "What gross pay do 26 hours at £14.50 produce?",
        "o": [
          "£377.00",
          "£348.00",
          "£353.00"
        ],
        "a": 0,
        "why": "26 × £14.50 = £377.00 before deductions."
      },
      {
        "q": "What is the gross difference from the 24-hour slip?",
        "o": [
          "£24.00",
          "£29.00",
          "£2.00"
        ],
        "a": 1,
        "why": "The missing two hours are £29.00 at the example rate."
      },
      {
        "q": "Why might the take-home correction differ from £29.00?",
        "o": [
          "The missing hours become unpaid when corrected",
          "The original maths fixes the shift record",
          "The corrected gross pay can change the deductions"
        ],
        "a": 2,
        "why": "Gross pay and net pay are different. Recheck deductions on the corrected slip."
      },
      {
        "q": "Which evidence makes an hours query useful?",
        "o": [
          "A colleague’s bank balance",
          "Only the amount you expected to spend",
          "The pay period, slip hours and matching shift records"
        ],
        "a": 2,
        "why": "The employer can identify the pay period and see which records disagree."
      },
      {
        "q": "£260.00 gross minus £12.00 and £6.00 leaves what?",
        "o": [
          "£242.00",
          "£232.00",
          "£254.00"
        ],
        "a": 0,
        "why": "Total deductions are £18.00, so net is £242.00 on the listed figures."
      },
      {
        "q": "If the displayed net is £232.00, how large is the inconsistency?",
        "o": [
          "£18.00",
          "£10.00",
          "£28.00"
        ],
        "a": 1,
        "why": "Subtract the displayed net from the £242.00 implied by the figures."
      },
      {
        "q": "Payroll says a shift will be paid in the next period. What should you ask?",
        "o": [
          "For all colleagues’ payslips",
          "For the same shift to be paid twice",
          "Which future payslip will show it"
        ],
        "a": 2,
        "why": "A specific period lets you check the promised payment later."
      },
      {
        "q": "Which question is best for an unfamiliar deduction?",
        "o": [
          "What is this listed deduction for and how was it calculated?",
          "Can you send me everyone else’s deductions?",
          "Can you remove all deductions immediately?"
        ],
        "a": 0,
        "why": "Name the specific line so payroll can explain it."
      },
      {
        "q": "How many decimal hours are in 12 hours 30 minutes?",
        "o": [
          "12.3",
          "12.5",
          "12.75"
        ],
        "a": 1,
        "why": "Thirty minutes is half an hour."
      },
      {
        "q": "Two approved hours at £14.00 are missing. What amount can you state with certainty before deductions?",
        "o": [
          "£28.00 net",
          "£14.00 gross",
          "£28.00 gross"
        ],
        "a": 2,
        "why": "Two times £14.00 is the extra gross pay. Net requires the deductions."
      },
      {
        "q": "A slip’s hours and gross agree with your timesheet. The bank credit is lower than net. What do you check next?",
        "o": [
          "Payment date and reference, then ask payroll about the difference",
          "Whether the hourly rate should be doubled",
          "Whether your colleague was paid gross"
        ],
        "a": 0,
        "why": "Verify you’re comparing the same payment and raise the specific discrepancy."
      },
      {
        "q": "Which number is computed before income tax or National Insurance deductions?",
        "o": [
          "Net pay",
          "Gross pay",
          "Bank deposit"
        ],
        "a": 1,
        "why": "Gross pay is pay before deductions."
      },
      {
        "q": "A slip lists 17 paid hours at £14.00 but £230.00 gross. What gross amount does the rate imply?",
        "o": [
          "£244.00",
          "£230.00",
          "£238.00"
        ],
        "a": 2,
        "why": "17 × £14.00 = £238.00. Ask payroll about the £8.00 difference."
      }
    ]
  },
  "south-africa-prepaid-electricity": {
    "lessons": [
      {
        "n": 1,
        "title": "Read the meter and the receipt",
        "shape": "Applied practice",
        "body": "<p><strong>Learning objective:</strong> Separate the money spent, the units bought, and the units remaining on the meter.</p><h3>Know what each number measures</h3><p>A prepaid electricity purchase adds energy credit. Eskom describes a system in which a valid token adds the purchased units to the meter’s existing credit. Electricity use is measured here in kilowatt-hours, written kWh. Rand tells you how much you spent. The receipt’s purchased kWh tells you how many units the purchase is meant to add. The meter’s remaining credit tells you how many units are left after spending some. Compare readings from the same meter and in the same units, and make sure the display is showing credit rather than another setting.</p>\n<h3>Work it through</h3><p>Thandi lives in a fictional shared flat. The example rate is R3 per kWh, with no fixed charges or deductions in the exercise. She spends R90, which buys 30 kWh because 90 ÷ 3 = 30. If she already has 12 kWh and nothing is used while she loads the token, the meter should now have 42 kWh. Real prices depend on the electricity supplier and tariff. A real purchase can also have other charges or adjustments. Use the actual purchased units shown on the receipt and ask the supplier about an unexpected difference. Never use the example’s R3 rate as a quote.</p>\n<h3>Check the plan against real life</h3><p>A receipt can be helpful even if you already know your budget in rand. Suppose two similar purchases credit different amounts of kWh. Your first check is whether you are comparing the same tariff, supplier, meter and total charged. A change in units is a reason to check the receipt and ask for an explanation, not evidence by itself that the meter is wrong. In this course every purchase uses one constant fictional rate so you can isolate the arithmetic.</p><p>Some shared households track contributions in rand while the meter records units for the whole flat. Treat those as two separate records. If three people split a R90 purchase equally, each contributes R30 and the meter gains the full 30 kWh under the sample rate. No meter reading tells you exactly which person used which units. Agree how to pay together before someone needs to make an urgent top-up.</p>\n<h3>Try a receipt check</h3><p>A housemate adds R75 under the same sample tariff. Write how many new units that buys and what you would expect to see on a meter with 9 kWh just before the top-up. The purchase adds 25 kWh. The balance is 34 kWh before any use. If power was used between readings, the new balance can be lower. Record the receipt’s units separately so you don’t treat that difference as evidence that all the units failed to load. Keep the receipt as a record, and avoid sharing the full meter number or unused token publicly.</p>\n<h3>Takeaway</h3><p>Record the rand paid, the number of units bought and the meter balance as separate figures. Use your supplier’s receipt for actual units.</p><p class=\"lesson-source\"><strong>Official sources:</strong> <a href=\"https://www.eskom.co.za/prepayment/prepayment-operation/\" target=\"_blank\" rel=\"noopener noreferrer\">Eskom · How prepayment works</a> · <a href=\"https://www.capetown.gov.za/work-and-business/commercial-utility-services/commercial-electricity-services/the-cost-of-electricity/\" target=\"_blank\" rel=\"noopener noreferrer\">City of Cape Town · The cost of electricity</a></p>",
        "quiz": [
          {
            "q": "At the sample R3/kWh rate, what does R90 buy?",
            "o": [
              "30 kWh",
              "90 kWh",
              "270 kWh"
            ],
            "a": 0,
            "why": "Divide rand spent by the sample rate. R90 ÷ R3 per kWh = 30 kWh."
          },
          {
            "q": "A meter starts at 12 kWh and a token adds 30 kWh. What is the balance before new use?",
            "o": [
              "18 kWh",
              "42 kWh",
              "30 kWh"
            ],
            "a": 1,
            "why": "Add the 30 purchased units to the 12 already on the meter."
          },
          {
            "q": "Which figure tells you how much energy credit is still available?",
            "o": [
              "The amount in rand on the old receipt",
              "The serial number on the meter",
              "The meter’s current balance in kWh"
            ],
            "a": 2,
            "why": "The meter’s credit balance tracks units remaining after usage."
          },
          {
            "q": "Should you use this course’s R3 tariff for a real purchase estimate?",
            "o": [
              "Check your actual supplier and tariff instead",
              "Yes, it is the national rate",
              "Yes, if you already have 12 kWh"
            ],
            "a": 0,
            "why": "The rate is fictional. Real bills and purchases depend on the supplier and tariff."
          },
          {
            "q": "A R75 top-up adds 25 kWh to a 9 kWh balance. What would you expect before use?",
            "o": [
              "25 kWh",
              "34 kWh",
              "16 kWh"
            ],
            "a": 1,
            "why": "The balance combines the existing 9 kWh and the new 25 kWh."
          }
        ]
      },
      {
        "n": 2,
        "title": "Estimate how many days the balance will last",
        "shape": "Applied practice",
        "body": "<p><strong>Learning objective:</strong> Calculate average daily usage and compare it to your balance and time to payday.</p><h3>Take two comparable readings</h3><p>Record the meter’s remaining kWh at the same time on two dates. If there were no purchases between readings, subtract the later reading from the earlier one to find the units used. Divide by the number of days between readings. If a top-up did happen, add the purchased units to the first balance before subtracting the later balance. For example, a start of 18 kWh, a 10 kWh top-up and an end of 16 kWh means 12 kWh was used. Leaving out that top-up would give a misleading estimate of 2 kWh.</p>\n<h3>Work it through</h3><p>Thandi records 42 kWh on Monday morning and 27 kWh on Thursday morning, without topping up in between. The household has used 15 kWh over three days, or 5 kWh per day. At that rate, 27 ÷ 5 = 5.4 days. The balance covers five complete days at the estimate, with 2 kWh remaining after day five. Payday is six days away. The household needs about 30 kWh to get there and has 27 kWh, so it is short by 3 kWh before adding any buffer. The gap is in units first. The example R3 tariff puts the cost of 3 kWh at R9.</p>\n<h3>Check the plan against real life</h3><p>Try tracking at roughly the same time for several days. The reading difference measures all use between the times you read the meter, not just the hours when someone was at home. If the pattern is uneven, keep two estimates: a typical day and a heavier day. For the payday decision, it is worth asking what would happen under the heavier pattern, especially if the current estimate leaves little room.</p><p>If your later balance is higher, check for a purchase you didn’t record before treating the difference as negative use. A shared household can avoid this mistake with one note that records each reading and every amount credited. For example, if a flat starts at 15 kWh, adds 12 kWh, and ends at 20 kWh, it used 7 kWh. Simply subtracting end from start would give an answer that does not describe actual consumption.</p>\n<h3>Try a faster-use scenario</h3><p>Suppose usage this week rises to 6 kWh a day. Estimate how long 27 kWh lasts and how many units you’d need over six days. 27 ÷ 6 = 4.5 days, and six days use 36 kWh, leaving a 9 kWh gap. One heavier cooking day, visitors or a change in household routines can make the past average less representative. Check the reading sooner when usage looks different. Compare your normal estimate with a higher-use version before assuming you can wait until the last day.</p>\n<h3>Takeaway</h3><p>Divide remaining kWh by recent kWh per day. Compare that estimate with the actual payday date and recheck if the pattern changes.</p><p class=\"lesson-source\"><strong>Official sources:</strong> <a href=\"https://www.eskom.co.za/prepayment/prepayment-operation/\" target=\"_blank\" rel=\"noopener noreferrer\">Eskom · How prepayment works</a> · <a href=\"https://www.capetown.gov.za/work-and-business/commercial-utility-services/commercial-electricity-services/the-cost-of-electricity/\" target=\"_blank\" rel=\"noopener noreferrer\">City of Cape Town · The cost of electricity</a></p>",
        "quiz": [
          {
            "q": "How much did the flat use between 42 kWh and 27 kWh with no top-up?",
            "o": [
              "27 kWh",
              "15 kWh",
              "69 kWh"
            ],
            "a": 1,
            "why": "42 − 27 = 15 kWh used."
          },
          {
            "q": "If 15 kWh was used over three days, what was average daily use?",
            "o": [
              "12 kWh per day",
              "45 kWh per day",
              "5 kWh per day"
            ],
            "a": 2,
            "why": "Divide 15 kWh by three days."
          },
          {
            "q": "At 5 kWh a day, how long does 27 kWh last at the estimate?",
            "o": [
              "5.4 days",
              "6 days",
              "4.5 days"
            ],
            "a": 0,
            "why": "27 ÷ 5 = 5.4 days, so it does not cover six full days."
          },
          {
            "q": "What is the six-day gap at 6 kWh per day with 27 kWh left?",
            "o": [
              "3 kWh",
              "9 kWh",
              "36 kWh"
            ],
            "a": 1,
            "why": "Six days at 6 kWh requires 36 kWh. Subtract the 27 kWh remaining."
          },
          {
            "q": "You start with 18 kWh, buy 10 kWh and end with 16 kWh. How much did you use?",
            "o": [
              "2 kWh",
              "44 kWh",
              "12 kWh"
            ],
            "a": 2,
            "why": "Add the top-up to the starting credit, then subtract the ending credit."
          }
        ]
      },
      {
        "n": 3,
        "title": "Choose when and how much to top up",
        "shape": "Applied practice",
        "body": "<p><strong>Learning objective:</strong> Make a top-up plan that covers the gap to payday and leaves a practical buffer.</p><h3>Choose the target before the amount</h3><p>Start with days until the next purchase you can afford. Multiply them by estimated daily use and add a buffer in kWh if you can. Subtract the meter’s remaining balance. When the result is positive, that is the number of extra units to look for. Only then use your actual tariff or recent receipts to estimate the rand needed. For a shared home, agree how much each person will contribute and when. Treat money promised for a future day as unavailable until it arrives.</p>\n<h3>Work it through</h3><p>Use the higher-use version for Thandi. Six days at 6 kWh use 36 kWh. She chooses a 4 kWh buffer for variation, setting a 40 kWh target. With 27 kWh left, she needs 13 extra units. At the fictional R3 per kWh that is R39. If the household has R45 set aside for electricity, it can buy the 13 kWh for R39 and keep R6 in the electricity budget. The meter would hold 40 kWh immediately after the top-up, leaving 4 kWh if the household actually uses 36. Check the meter before choosing the purchase amount, and check the credited units after loading the token.</p>\n<h3>Check the plan against real life</h3><p>The date you can buy more matters as much as the amount. If you intend to buy a token on payday, consider when the money will clear and when somebody can load the units. Check the balance earlier so you have time to deal with a delay. A buffer can be measured in units or days. If usage is 6 kWh in a heavy day, a 4 kWh buffer is less than a full extra day. Choose the buffer with that difference in mind.</p><p>Before the next purchase, compare actual use with the earlier estimate. If the 40 kWh balance is down to 17 kWh after four days, you used 23 kWh, or 5.75 per day. The estimate of 6 per day was close, and you can revise the remaining-day plan from the current 17 kWh rather than planning from the old balance. A budgeting loop works because you check and adjust while you still have choices.</p>\n<h3>Try a tighter budget</h3><p>Imagine only R24 is available under the same sample tariff. It buys 8 kWh, taking the balance to 35 kWh. That is 1 kWh below the six-day higher-use estimate and 5 kWh below the buffered target. Write the next check-in time and one practical fallback. You could confirm a housemate’s contribution, plan a smaller second top-up before the balance runs out, or reduce avoidable use if it is safe and realistic. If the household relies on electricity for essential equipment, make a plan that protects that use. Don’t count on a change to essential use as a substitute for a realistic top-up plan.</p>\n<h3>Takeaway</h3><p>Plan in units first, translate the gap into rand second, and choose a date to check the meter before the balance is low.</p><p class=\"lesson-source\"><strong>Official sources:</strong> <a href=\"https://www.eskom.co.za/prepayment/prepayment-operation/\" target=\"_blank\" rel=\"noopener noreferrer\">Eskom · How prepayment works</a> · <a href=\"https://www.capetown.gov.za/work-and-business/commercial-utility-services/commercial-electricity-services/the-cost-of-electricity/\" target=\"_blank\" rel=\"noopener noreferrer\">City of Cape Town · The cost of electricity</a></p>",
        "quiz": [
          {
            "q": "With a 36 kWh usage estimate and a 4 kWh buffer, what target should Thandi use?",
            "o": [
              "32 kWh",
              "36 kWh",
              "40 kWh"
            ],
            "a": 2,
            "why": "Add the usage estimate and buffer."
          },
          {
            "q": "How many extra units does she need to reach 40 kWh from 27 kWh?",
            "o": [
              "13 kWh",
              "9 kWh",
              "4 kWh"
            ],
            "a": 0,
            "why": "40 − 27 = 13 kWh, including the buffer."
          },
          {
            "q": "What do 13 kWh cost at the fictional R3/kWh rate?",
            "o": [
              "R13",
              "R39",
              "R16"
            ],
            "a": 1,
            "why": "Multiply 13 kWh by R3 per kWh."
          },
          {
            "q": "Adding 8 kWh to 27 kWh leaves what gap against 36 kWh of expected use?",
            "o": [
              "5 kWh",
              "9 kWh",
              "1 kWh"
            ],
            "a": 2,
            "why": "You would have 35 kWh, which is 1 kWh below expected use before the buffer."
          },
          {
            "q": "What action best reduces the risk of running out?",
            "o": [
              "Check the meter before the estimate expires and arrange the next top-up",
              "Wait for the power to stop as the first check",
              "Ignore the higher-use estimate because it is inconvenient"
            ],
            "a": 0,
            "why": "A scheduled recheck gives you time to react if usage rises or a payment is delayed."
          }
        ]
      }
    ],
    "exam": [
      {
        "q": "At the sample R3/kWh rate, what does R90 buy?",
        "o": [
          "30 kWh",
          "90 kWh",
          "270 kWh"
        ],
        "a": 0,
        "why": "Divide rand spent by the sample rate. R90 ÷ R3 per kWh = 30 kWh."
      },
      {
        "q": "A meter starts at 12 kWh and a token adds 30 kWh. What is the balance before new use?",
        "o": [
          "18 kWh",
          "42 kWh",
          "30 kWh"
        ],
        "a": 1,
        "why": "Add the 30 purchased units to the 12 already on the meter."
      },
      {
        "q": "Which figure tells you how much energy credit is still available?",
        "o": [
          "The amount in rand on the old receipt",
          "The serial number on the meter",
          "The meter’s current balance in kWh"
        ],
        "a": 2,
        "why": "The meter’s credit balance tracks units remaining after usage."
      },
      {
        "q": "Should you use this course’s R3 tariff for a real purchase estimate?",
        "o": [
          "Check your actual supplier and tariff instead",
          "Yes, it is the national rate",
          "Yes, if you already have 12 kWh"
        ],
        "a": 0,
        "why": "The rate is fictional. Real bills and purchases depend on the supplier and tariff."
      },
      {
        "q": "A R75 top-up adds 25 kWh to a 9 kWh balance. What would you expect before use?",
        "o": [
          "25 kWh",
          "34 kWh",
          "16 kWh"
        ],
        "a": 1,
        "why": "The balance combines the existing 9 kWh and the new 25 kWh."
      },
      {
        "q": "How much did the flat use between 42 kWh and 27 kWh with no top-up?",
        "o": [
          "27 kWh",
          "15 kWh",
          "69 kWh"
        ],
        "a": 1,
        "why": "42 − 27 = 15 kWh used."
      },
      {
        "q": "If 15 kWh was used over three days, what was average daily use?",
        "o": [
          "12 kWh per day",
          "45 kWh per day",
          "5 kWh per day"
        ],
        "a": 2,
        "why": "Divide 15 kWh by three days."
      },
      {
        "q": "At 5 kWh a day, how long does 27 kWh last at the estimate?",
        "o": [
          "5.4 days",
          "6 days",
          "4.5 days"
        ],
        "a": 0,
        "why": "27 ÷ 5 = 5.4 days, so it does not cover six full days."
      },
      {
        "q": "What is the six-day gap at 6 kWh per day with 27 kWh left?",
        "o": [
          "3 kWh",
          "9 kWh",
          "36 kWh"
        ],
        "a": 1,
        "why": "Six days at 6 kWh requires 36 kWh. Subtract the 27 kWh remaining."
      },
      {
        "q": "You start with 18 kWh, buy 10 kWh and end with 16 kWh. How much did you use?",
        "o": [
          "2 kWh",
          "44 kWh",
          "12 kWh"
        ],
        "a": 2,
        "why": "Add the top-up to the starting credit, then subtract the ending credit."
      },
      {
        "q": "With a 36 kWh usage estimate and a 4 kWh buffer, what target should Thandi use?",
        "o": [
          "32 kWh",
          "36 kWh",
          "40 kWh"
        ],
        "a": 2,
        "why": "Add the usage estimate and buffer."
      },
      {
        "q": "How many extra units does she need to reach 40 kWh from 27 kWh?",
        "o": [
          "13 kWh",
          "9 kWh",
          "4 kWh"
        ],
        "a": 0,
        "why": "40 − 27 = 13 kWh, including the buffer."
      },
      {
        "q": "What do 13 kWh cost at the fictional R3/kWh rate?",
        "o": [
          "R13",
          "R39",
          "R16"
        ],
        "a": 1,
        "why": "Multiply 13 kWh by R3 per kWh."
      },
      {
        "q": "Adding 8 kWh to 27 kWh leaves what gap against 36 kWh of expected use?",
        "o": [
          "5 kWh",
          "9 kWh",
          "1 kWh"
        ],
        "a": 2,
        "why": "You would have 35 kWh, which is 1 kWh below expected use before the buffer."
      },
      {
        "q": "What action best reduces the risk of running out?",
        "o": [
          "Check the meter before the estimate expires and arrange the next top-up",
          "Wait for the power to stop as the first check",
          "Ignore the higher-use estimate because it is inconvenient"
        ],
        "a": 0,
        "why": "A scheduled recheck gives you time to react if usage rises or a payment is delayed."
      },
      {
        "q": "A 20 kWh balance falls to 8 kWh over two days with no purchase. What is daily use?",
        "o": [
          "4 kWh per day",
          "6 kWh per day",
          "12 kWh per day"
        ],
        "a": 1,
        "why": "(20 − 8) ÷ 2 = 6 kWh a day."
      },
      {
        "q": "You need five days at 4 kWh a day and have 14 kWh. What is your gap before a buffer?",
        "o": [
          "4 kWh",
          "20 kWh",
          "6 kWh"
        ],
        "a": 2,
        "why": "Five days need 20 kWh. Subtract your 14 kWh credit."
      },
      {
        "q": "At the exercise rate, what does a 6 kWh gap cost?",
        "o": [
          "R18",
          "R6",
          "R2"
        ],
        "a": 0,
        "why": "6 kWh × R3 per kWh = R18."
      },
      {
        "q": "Which source is best for the real units bought?",
        "o": [
          "A neighbour’s rate on a different tariff",
          "The actual supplier’s purchase receipt",
          "The fictional tariff in this course"
        ],
        "a": 1,
        "why": "The actual receipt reflects your purchase, including the units it credits."
      },
      {
        "q": "A housemate says they can contribute after payday. What amount is available from them for a top-up today?",
        "o": [
          "Their full promised contribution",
          "Double the promised contribution",
          "R0 until the money arrives"
        ],
        "a": 2,
        "why": "Plan around cash you have by the purchase date."
      }
    ]
  },
  "australia-changing-shifts": {
    "lessons": [
      {
        "n": 1,
        "title": "Turn two rosters into a realistic pay range",
        "shape": "Applied practice",
        "body": "<p><strong>Learning objective:</strong> Use offered shifts and example take-home pay to plan for both quiet and busy weeks.</p><h3>Read the roster as a plan</h3><p>An Australian roster lists when shifts are scheduled. The Fair Work Ombudsman describes casual employment as involving no firm advance commitment to ongoing work and a casual loading or a specific casual pay rate under an applicable arrangement. A roster can help you estimate income, but available shifts can change. Having changing hours is not by itself the test for casual status. Check the employment information that applies to your job and use actual payslips to learn what arrives in your account. This exercise uses fictional take-home amounts and does not calculate an award rate, a loading or tax.</p>\n<h3>Work it through</h3><p>Maya works casual shifts at a fictional café. Her quiet roster is Tuesday 4 hours and Saturday 6 hours, for 10 hours and A$240 take-home. Her busy roster is Tuesday 4, Thursday 5, Saturday 6 and Sunday 5 hours, for 20 hours and A$470 take-home. The amounts are given, not calculated from an hourly rate. The busy week adds 10 hours and A$230 take-home, but Maya has never been promised those extra shifts next week. The simple average of the two take-home amounts is A$355. An A$355 spending plan would exceed a quiet week’s pay by A$115.</p>\n<h3>Check the plan against real life</h3><p>If roster A and roster B both look possible, list the commitments you can carry in either one. That could be rent, everyday meals and the cost to get to confirmed shifts. Then list items you can decide after pay comes in. This is easier than guessing the exact roster weeks in advance. A change to offered hours can reduce income and alter costs together. One fewer shift may save a bus fare but still reduce the amount available for bills.</p><p>Compare two quiet weeks as well as a quiet week and a busy week. If the hours look similar but the take-home deposits differ, keep both figures and check the pay records for the reason before making a prediction. The amount you use for a budget can be a reasonable estimate even when the payroll details vary. Update it when the roster and pay history give you better evidence.</p>\n<h3>Try a roster check</h3><p>Suppose the weekend shift changes before your week starts. Write three separate entries: offered hours, hours you actually worked and take-home pay when the deposit clears. For a four-hour Tuesday and a five-hour Saturday, the new roster is nine hours. Revisit the plan before counting optional spending. If you need a closer estimate, compare it with a recent payslip for similar shifts, then replace the estimate with the actual deposit. Avoid using a busier week’s payslip as proof that a quieter week will bring in the same amount.</p>\n<h3>Takeaway</h3><p>Use a quiet roster and its estimated take-home pay to plan essentials. Treat income from extra shifts as available after it arrives.</p><p class=\"lesson-source\"><strong>Official sources:</strong> <a href=\"https://www.fairwork.gov.au/starting-employment/types-of-employees/casual-employees\" target=\"_blank\" rel=\"noopener noreferrer\">Fair Work Ombudsman · Casual employees</a> · <a href=\"https://www.fairwork.gov.au/employment-conditions/hours-of-work-breaks-and-rosters\" target=\"_blank\" rel=\"noopener noreferrer\">Fair Work Ombudsman · Hours of work, breaks and rosters</a></p>",
        "quiz": [
          {
            "q": "How many hours are on Maya’s quiet roster?",
            "o": [
              "10",
              "15",
              "20"
            ],
            "a": 0,
            "why": "Tuesday’s four hours and Saturday’s six add to 10."
          },
          {
            "q": "How much extra take-home pay does the busy roster produce in the example?",
            "o": [
              "A$355",
              "A$230",
              "A$470"
            ],
            "a": 1,
            "why": "A$470 minus A$240 is A$230."
          },
          {
            "q": "What happens if Maya budgets A$355 for a quiet week paid at A$240?",
            "o": [
              "The plan has A$115 spare",
              "The plan fits because both rosters average A$355",
              "The plan is A$115 over the available pay"
            ],
            "a": 2,
            "why": "The cash for that week is A$240, so 355 − 240 = 115 over."
          },
          {
            "q": "Does a roster with changing hours by itself determine casual status?",
            "o": [
              "No, Fair Work describes other factors",
              "Yes, any shift change proves casual status",
              "Yes, provided the job is at a café"
            ],
            "a": 0,
            "why": "Fair Work describes the employment relationship and casual loading or rate in addition to roster patterns."
          },
          {
            "q": "Which number is useful when the pay actually arrives?",
            "o": [
              "The busiest roster you once had",
              "The take-home amount deposited",
              "The total hours you wish to work"
            ],
            "a": 1,
            "why": "Use the actual take-home deposit to replace your estimate."
          }
        ]
      },
      {
        "n": 2,
        "title": "Make the quiet week cover essentials",
        "shape": "Applied practice",
        "body": "<p><strong>Learning objective:</strong> Build a weekly essentials budget before deciding what is available for optional spending.</p><h3>Use the same time period</h3><p>A roster can show a week, while rent or a phone bill may be due on a different cycle. Compare income and expenses over the same period. For a monthly bill you can estimate a weekly set-aside by multiplying by 12 and dividing by 52. That is a budgeting estimate. Check how much is due before your next pay because an average does not put money aside in time for a bill that is due tomorrow. Mark costs that change with the roster, such as transit fares to work.</p>\n<h3>Work it through</h3><p>Maya needs A$125 for her share of housing, A$55 for groceries, A$25 for transport and A$15 for her share of phone and utility costs. Those amounts are for the quiet week and sum to A$220. Her A$240 take-home leaves A$20. She chooses to set aside A$10 as a small buffer and leave A$10 unassigned for the week. This plan works on the quiet roster because the named costs come first. If groceries rise by A$12 and everything else is unchanged, essentials become A$232. Only A$8 then remains, so the planned A$10 buffer would overcommit the week by A$2.</p>\n<h3>Check the plan against real life</h3><p>Separate costs with a due date from weekly spending that can move. Put this week’s rent and the bus fares for offered shifts on the plan first. Make any transfers to a future bill fund only after checking what must be paid before the next deposit. If you are trying the plan on paper, mark each amount as already allocated or still free, so the same A$20 does not get promised to two things.</p><p>A useful essentials budget is specific enough to survive interruptions. If you have A$25 planned for transport but a roster change raises it to A$32, the quiet-week surplus drops from A$20 to A$13. Leaving A$10 aside remains possible in that version, and A$3 remains free. If a second cost changes, update the surplus and buffer again before deciding what to spend. Small changes matter when the starting margin is narrow.</p>\n<h3>Try the next due date</h3><p>Use a fictional A$52 monthly phone bill. Its weekly equivalent is A$12 because A$52 × 12 ÷ 52 = A$12. Suppose the full A$52 is due this week and only A$36 has already been set aside. An A$12 transfer leaves the bill fund at A$48 and still A$4 short. Add the extra A$4 to the planned transfer, if the budget permits, or adjust another decision before the bill is due. When using a bill fund, count the weekly set-aside in the plan and use the fund to pay the bill. Avoid counting both as separate new spending.</p>\n<h3>Takeaway</h3><p>List what the quiet pay needs to cover, put due dates beside the amounts and adjust before optional spending.</p><p class=\"lesson-source\"><strong>Official sources:</strong> <a href=\"https://www.fairwork.gov.au/starting-employment/types-of-employees/casual-employees\" target=\"_blank\" rel=\"noopener noreferrer\">Fair Work Ombudsman · Casual employees</a> · <a href=\"https://www.fairwork.gov.au/employment-conditions/hours-of-work-breaks-and-rosters\" target=\"_blank\" rel=\"noopener noreferrer\">Fair Work Ombudsman · Hours of work, breaks and rosters</a></p>",
        "quiz": [
          {
            "q": "How much do Maya’s quiet-week essentials total?",
            "o": [
              "A$240",
              "A$220",
              "A$205"
            ],
            "a": 1,
            "why": "125 + 55 + 25 + 15 = 220."
          },
          {
            "q": "What remains from A$240 after those essentials?",
            "o": [
              "A$35",
              "A$0",
              "A$20"
            ],
            "a": 2,
            "why": "A$240 − A$220 = A$20 before any buffer transfer."
          },
          {
            "q": "If groceries rise by A$12, what remains before the buffer transfer?",
            "o": [
              "A$8",
              "A$12",
              "A$32"
            ],
            "a": 0,
            "why": "The remaining A$20 falls by A$12."
          },
          {
            "q": "What weekly contribution corresponds to a fictional A$52 monthly bill?",
            "o": [
              "A$13",
              "A$12",
              "A$52"
            ],
            "a": 1,
            "why": "A$52 times 12 months divided by 52 weeks gives A$12."
          },
          {
            "q": "A bill of A$52 is due. You have A$36 in its fund and add A$12. What is still missing?",
            "o": [
              "A$16",
              "A$12",
              "A$4"
            ],
            "a": 2,
            "why": "A$36 + A$12 = A$48, so A$4 is needed."
          }
        ]
      },
      {
        "n": 3,
        "title": "Use a busy week to protect the next quiet one",
        "shape": "Applied practice",
        "body": "<p><strong>Learning objective:</strong> Decide how much of a busy deposit to set aside for a specific future shortfall.</p><h3>Plan for a week below the usual floor</h3><p>A quiet-week budget needs a backup for a week with fewer shifts than expected. Write down one plausible shortfall and decide what the backup money is for. A separate named balance can make it easier to see how much is available. Set the target using the upcoming gap, then decide how much to put aside once the current week’s essentials are covered. You can adjust the target as the roster changes. A buffer is there to cover tight weeks, so using it for the planned gap is part of the plan.</p>\n<h3>Work it through</h3><p>Maya’s busy week delivers A$470. Extra transport raises this week’s essentials by A$10 from A$220 to A$230, leaving A$240. Next week may only pay A$190, while her estimated essentials are A$220. She sets aside A$30 for that possible shortfall. She also chooses A$50 for a second tight week, making the transfer A$80 and leaving A$160 of the busy-week surplus unassigned. If the A$190 week happens and essentials stay at A$220, she can draw A$30 from the fund and leave A$50 for later. If she earns the normal A$240, she can leave the A$80 available.</p>\n<h3>Check the plan against real life</h3><p>Think about a buffer as money you move through time. Transferring A$80 from a busy week does not create any new income. It leaves less available now so you can use that amount later if fewer shifts are offered. If next week turns out to be busy too, you can leave the fund in place or give it a new target once upcoming essentials are covered. Give the balance one main purpose so you know when to use it.</p><p>Make a budget note you can use on payday: take-home received, essentials due before next pay, surplus and the gap you want to cover. For example, a A$300 deposit less A$245 in essentials leaves A$55. If the first projected gap is A$40, allocating A$40 leaves A$15. If the gap grows to A$65 before payday, the planned A$40 covers only part and you need to arrange the remaining A$25. Revising the plan early matters more than hitting a fixed savings percentage.</p>\n<h3>Try a smaller busy deposit</h3><p>Now suppose the busy week pays A$290 and essentials are still A$230. There is A$60 free, so an A$80 transfer would overcommit the budget by A$20. Ask which part matters first. The next possible shortfall is A$30. Maya can set that much aside first, then choose to put the other A$30 towards the second tight week. She has saved A$60 and used the full surplus. If she needs some of the surplus for another obligation before then, add that obligation to the plan before transferring. Recheck the roster and the dates instead of assuming a single rule fits every week.</p>\n<h3>Takeaway</h3><p>Use actual busy-week surplus to cover a named future gap. Update the transfer when the deposit or expenses change.</p><p class=\"lesson-source\"><strong>Official sources:</strong> <a href=\"https://www.fairwork.gov.au/starting-employment/types-of-employees/casual-employees\" target=\"_blank\" rel=\"noopener noreferrer\">Fair Work Ombudsman · Casual employees</a> · <a href=\"https://www.fairwork.gov.au/employment-conditions/hours-of-work-breaks-and-rosters\" target=\"_blank\" rel=\"noopener noreferrer\">Fair Work Ombudsman · Hours of work, breaks and rosters</a></p>",
        "quiz": [
          {
            "q": "How much remains after A$230 of busy-week essentials from A$470 pay?",
            "o": [
              "A$250",
              "A$30",
              "A$240"
            ],
            "a": 2,
            "why": "A$470 − A$230 = A$240."
          },
          {
            "q": "If next week pays A$190 and essentials are A$220, what is the expected gap?",
            "o": [
              "A$30",
              "A$20",
              "A$50"
            ],
            "a": 0,
            "why": "A$220 − A$190 = A$30."
          },
          {
            "q": "After setting aside A$80 from the original A$240 surplus, what is unassigned?",
            "o": [
              "A$50",
              "A$160",
              "A$80"
            ],
            "a": 1,
            "why": "Subtract A$80 from A$240."
          },
          {
            "q": "What remains in an A$80 buffer after covering a A$30 shortfall?",
            "o": [
              "A$110",
              "A$30",
              "A$50"
            ],
            "a": 2,
            "why": "A$80 minus A$30 leaves A$50."
          },
          {
            "q": "A smaller busy week leaves A$60 spare and the first future gap is A$30. What transfer can you make without overcommitting?",
            "o": [
              "A$30 for the immediate gap, with up to A$30 left for the next goal",
              "A$80 because that was the original plan",
              "A$90 because the week was busier"
            ],
            "a": 0,
            "why": "The transfer cannot exceed A$60 of surplus. Cover the first A$30 gap before directing the rest."
          }
        ]
      }
    ],
    "exam": [
      {
        "q": "How many hours are on Maya’s quiet roster?",
        "o": [
          "10",
          "15",
          "20"
        ],
        "a": 0,
        "why": "Tuesday’s four hours and Saturday’s six add to 10."
      },
      {
        "q": "How much extra take-home pay does the busy roster produce in the example?",
        "o": [
          "A$355",
          "A$230",
          "A$470"
        ],
        "a": 1,
        "why": "A$470 minus A$240 is A$230."
      },
      {
        "q": "What happens if Maya budgets A$355 for a quiet week paid at A$240?",
        "o": [
          "The plan has A$115 spare",
          "The plan fits because both rosters average A$355",
          "The plan is A$115 over the available pay"
        ],
        "a": 2,
        "why": "The cash for that week is A$240, so 355 − 240 = 115 over."
      },
      {
        "q": "Does a roster with changing hours by itself determine casual status?",
        "o": [
          "No, Fair Work describes other factors",
          "Yes, any shift change proves casual status",
          "Yes, provided the job is at a café"
        ],
        "a": 0,
        "why": "Fair Work describes the employment relationship and casual loading or rate in addition to roster patterns."
      },
      {
        "q": "Which number is useful when the pay actually arrives?",
        "o": [
          "The busiest roster you once had",
          "The take-home amount deposited",
          "The total hours you wish to work"
        ],
        "a": 1,
        "why": "Use the actual take-home deposit to replace your estimate."
      },
      {
        "q": "How much do Maya’s quiet-week essentials total?",
        "o": [
          "A$240",
          "A$220",
          "A$205"
        ],
        "a": 1,
        "why": "125 + 55 + 25 + 15 = 220."
      },
      {
        "q": "What remains from A$240 after those essentials?",
        "o": [
          "A$35",
          "A$0",
          "A$20"
        ],
        "a": 2,
        "why": "A$240 − A$220 = A$20 before any buffer transfer."
      },
      {
        "q": "If groceries rise by A$12, what remains before the buffer transfer?",
        "o": [
          "A$8",
          "A$12",
          "A$32"
        ],
        "a": 0,
        "why": "The remaining A$20 falls by A$12."
      },
      {
        "q": "What weekly contribution corresponds to a fictional A$52 monthly bill?",
        "o": [
          "A$13",
          "A$12",
          "A$52"
        ],
        "a": 1,
        "why": "A$52 times 12 months divided by 52 weeks gives A$12."
      },
      {
        "q": "A bill of A$52 is due. You have A$36 in its fund and add A$12. What is still missing?",
        "o": [
          "A$16",
          "A$12",
          "A$4"
        ],
        "a": 2,
        "why": "A$36 + A$12 = A$48, so A$4 is needed."
      },
      {
        "q": "How much remains after A$230 of busy-week essentials from A$470 pay?",
        "o": [
          "A$250",
          "A$30",
          "A$240"
        ],
        "a": 2,
        "why": "A$470 − A$230 = A$240."
      },
      {
        "q": "If next week pays A$190 and essentials are A$220, what is the expected gap?",
        "o": [
          "A$30",
          "A$20",
          "A$50"
        ],
        "a": 0,
        "why": "A$220 − A$190 = A$30."
      },
      {
        "q": "After setting aside A$80 from the original A$240 surplus, what is unassigned?",
        "o": [
          "A$50",
          "A$160",
          "A$80"
        ],
        "a": 1,
        "why": "Subtract A$80 from A$240."
      },
      {
        "q": "What remains in an A$80 buffer after covering a A$30 shortfall?",
        "o": [
          "A$110",
          "A$30",
          "A$50"
        ],
        "a": 2,
        "why": "A$80 minus A$30 leaves A$50."
      },
      {
        "q": "A smaller busy week leaves A$60 spare and the first future gap is A$30. What transfer can you make without overcommitting?",
        "o": [
          "A$30 for the immediate gap, with up to A$30 left for the next goal",
          "A$80 because that was the original plan",
          "A$90 because the week was busier"
        ],
        "a": 0,
        "why": "The transfer cannot exceed A$60 of surplus. Cover the first A$30 gap before directing the rest."
      },
      {
        "q": "A week pays A$250 and essentials total A$230. What’s free before any other commitments?",
        "o": [
          "A$30",
          "A$20",
          "A$480"
        ],
        "a": 1,
        "why": "Subtract the A$230 essentials from A$250 take-home."
      },
      {
        "q": "Why does Maya include A$10 extra travel in the busy week?",
        "o": [
          "Extra transport always comes out of gross pay automatically",
          "A roster determines the price of a fare",
          "Working more shifts can increase the cost of getting to work"
        ],
        "a": 2,
        "why": "Budget for the costs of the additional shifts as well as the higher take-home pay."
      },
      {
        "q": "A fund contains A$45 and you need A$60 to cover a quiet week. What is the remaining gap?",
        "o": [
          "A$15",
          "A$45",
          "A$105"
        ],
        "a": 0,
        "why": "A$60 − A$45 = A$15."
      },
      {
        "q": "You start with A$80 set aside. The expected gap is avoided. What can you do with the buffer?",
        "o": [
          "Treat it as a new guaranteed weekly deposit",
          "Leave it for a future quiet week",
          "Subtract A$30 even though it was not needed"
        ],
        "a": 1,
        "why": "The buffer can stay available when there is no gap to cover."
      },
      {
        "q": "Which item should drive the size of the next buffer transfer?",
        "o": [
          "A fixed amount based only on your busiest roster",
          "The number of shifts that fit on a printed page",
          "A real future gap and the surplus you actually have"
        ],
        "a": 2,
        "why": "Use the shortfall you want to cover and the cash currently available."
      }
    ]
  }
};
