from pydantic import BaseModel, Field

class CarDetails(BaseModel):
    brand: str
    model: str
    year: int
    km_driven: float = Field(ge=0)
    condition: str
    fuel: str
    registered_city: str
    transaction_type: str
