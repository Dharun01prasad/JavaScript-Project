export function dateFormat(today, deliveryDays){
    return (today.add(deliveryDays, "days")).format(
        'ddd, MMM D'
    );
    
}
export let deliveryOptions = [
    {
        option: '1',
        deliveryDays: '7',
        price: 0
    },
    {
        option: '2',
        deliveryDays: '3',
        price: 499
    },
    {
        option: '3',
        deliveryDays: '1',
        price: 999
    }
]