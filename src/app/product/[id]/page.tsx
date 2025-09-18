export default function ProductPage({ params }: { params: { id: string } }) {
    return (
      <div className="container py-12 md:py-24">
        <h1 className="text-4xl font-headline font-bold">Product Details</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Details for product with ID: {params.id} will go here, including QR verification.
        </p>
      </div>
    );
  }
  