export const formatPrice = (cents)=> new Intl.NumberFormat('de-DE', {style:'currency', currency:'EUR'}).format(cents/100);
