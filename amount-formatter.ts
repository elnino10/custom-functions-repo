const formatAmount = (amount: number, currency: string) => {
    const formatter =  Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })

    return formatter;
}

console.log(formatAmount(1234.5, 'GBP').format(1234.5)); // $1,234.50
