export function notFoundHandler(req,res){
    res.status(404).json({error:`route not found: ${req.method} ${req.originalUrl}`});
}